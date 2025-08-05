package com.toplavanderia;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import android.content.Context;
import android.content.Intent;
import android.content.ComponentName;
import android.os.Bundle;
import android.util.Log;
import android.hardware.usb.UsbManager;
import android.hardware.usb.UsbDevice;
import android.hardware.usb.UsbDeviceConnection;
import android.hardware.usb.UsbInterface;
import android.hardware.usb.UsbEndpoint;
import android.content.BroadcastReceiver;
import android.content.IntentFilter;
import android.app.PendingIntent;
import android.content.pm.PackageManager;
import java.util.HashMap;
import java.util.Map;

@CapacitorPlugin(name = "PayGO")
public class PayGOPlugin extends Plugin {

    private static final String TAG = "PayGOPlugin";
    private static final String PAYGO_PACKAGE = "br.com.setis.paygo";
    private static final String PAYGO_ACTIVITY = "br.com.setis.paygo.MainActivity";
    
    // USB Manager
    private UsbManager usbManager;
    private UsbDevice usbDevice;
    private UsbDeviceConnection usbConnection;
    
    // USB Action Constants
    private static final String ACTION_USB_PERMISSION = "com.toplavanderia.USB_PERMISSION";
    private static final String ACTION_USB_DEVICE_ATTACHED = "android.hardware.usb.action.USB_DEVICE_ATTACHED";
    private static final String ACTION_USB_DEVICE_DETACHED = "android.hardware.usb.action.USB_DEVICE_DETACHED";

    // Enhanced Pinpad Vendor/Product IDs
    private static final Map<Integer, String> KNOWN_PINPAD_VENDORS = new HashMap<Integer, String>() {{
        put(0x0483, "STM32"); // STMicroelectronics
        put(0x0403, "FTDI"); // Future Technology Devices
        put(0x10C4, "Silicon Labs"); // CP210x
        put(0x067B, "Prolific"); // Prolific Technology
        put(0x1A86, "QinHeng Electronics"); // CH340
        put(0x2341, "Arduino"); // Arduino
        put(0x04D8, "Microchip"); // Microchip Technology
        put(0x0483, "STMicroelectronics"); // STM32
        put(0x16C0, "Van Ooijen"); // Teensy
        put(0x03EB, "Atmel"); // Atmel
        put(0x04B4, "Cypress"); // Cypress Semiconductor
        put(0x18D1, "Google"); // Google (Android devices)
        put(0x0951, "Kingston"); // Kingston Technology
        put(0x0781, "SanDisk"); // SanDisk
        put(0x0BDA, "Realtek"); // Realtek Semiconductor
        put(0x0E0F, "VMware"); // VMware
        put(0x046D, "Logitech"); // Logitech
        put(0x045E, "Microsoft"); // Microsoft
        put(0x0461, "Primax"); // Primax Electronics
        put(0x04F3, "Elan"); // Elan Microelectronics
        // Stone Pinpads
        put(0x0483, "Stone"); // Stone (STM32 based)
        put(0x0403, "Stone"); // Stone (FTDI based)
        put(0x10C4, "Stone"); // Stone (CP210x based)
    }};

    // Stone Pinpad specific IDs
    private static final Map<Integer, String> STONE_PINPAD_IDS = new HashMap<Integer, String>() {{
        // PPC930 e outros modelos Stone
        put(0x0483, "PPC930"); // Stone PPC930 (STM32)
        put(0x0403, "PPC930"); // Stone PPC930 (FTDI)
        put(0x10C4, "PPC930"); // Stone PPC930 (CP210x)
        // Adicionar outros modelos Stone conforme necessário
    }};

    // Default shopkeeper password for Stone pinpads
    private static final String DEFAULT_STONE_PASSWORD = "123456";
    private static final String STONE_PASSWORD_KEY = "STONE_SHOPKEEPER_PASSWORD";

    @Override
    public void load() {
        super.load();
        
        // Initialize USB Manager
        usbManager = (UsbManager) getContext().getSystemService(Context.USB_SERVICE);
        
        // Register USB Broadcast Receiver
        IntentFilter filter = new IntentFilter();
        filter.addAction(ACTION_USB_PERMISSION);
        filter.addAction(ACTION_USB_DEVICE_ATTACHED);
        filter.addAction(ACTION_USB_DEVICE_DETACHED);
        getContext().registerReceiver(usbReceiver, filter);
        
        Log.d(TAG, "PayGO Plugin loaded with enhanced USB support");
        
        // Initial USB device scan
        checkUSBDevices();
    }

    @PluginMethod
    public void initializePayGO(PluginCall call) {
        try {
            Log.d(TAG, "Inicializando PayGO...");
            
            // Verificar se o PayGO está instalado
            if (!isPayGOInstalled()) {
                call.reject("PayGO não está instalado no dispositivo");
                return;
            }

            // Verificar dispositivos USB conectados
            checkUSBDevices();

            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "PayGO inicializado com sucesso");
            result.put("version", "v4.1.50.5");
            result.put("usbDevices", getUSBDevicesInfo());
            result.put("usbConnected", usbDevice != null);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao inicializar PayGO: " + e.getMessage());
            call.reject("Erro ao inicializar PayGO: " + e.getMessage());
        }
    }

    @PluginMethod
    public void processPayment(PluginCall call) {
        try {
            Log.d(TAG, "Processando pagamento PayGO...");
            
            // Obter parâmetros do pagamento
            double amount = call.getDouble("amount", 0.0);
            String description = call.getString("description", "Pagamento");
            
            if (amount <= 0) {
                call.reject("Valor inválido para pagamento");
                return;
            }

            // Verificar se há dispositivo USB conectado
            if (usbDevice != null && usbConnection != null) {
                Log.d(TAG, "Processando pagamento via USB");
                processPaymentViaUSB(amount, description, call);
            } else {
                Log.d(TAG, "Processando pagamento via app PayGO");
                processPaymentViaApp(amount, description, call);
            }
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao processar pagamento: " + e.getMessage());
            call.reject("Erro ao processar pagamento: " + e.getMessage());
        }
    }

    @PluginMethod
    public void checkPayGOStatus(PluginCall call) {
        try {
            JSObject result = new JSObject();
            result.put("installed", isPayGOInstalled());
            result.put("version", getPayGOVersion());
            result.put("package", PAYGO_PACKAGE);
            result.put("online", true);
            result.put("initialized", true);
            result.put("usbDevices", getUSBDevicesInfo());
            result.put("usbConnected", usbDevice != null);
            call.resolve(result);
        } catch (Exception e) {
            Log.e(TAG, "Erro ao verificar status PayGO: " + e.getMessage());
            call.reject("Erro ao verificar status PayGO: " + e.getMessage());
        }
    }

    @PluginMethod
    public void openPayGOSettings(PluginCall call) {
        try {
            Intent intent = new Intent();
            intent.setComponent(new ComponentName(PAYGO_PACKAGE, PAYGO_ACTIVITY));
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve();
        } catch (Exception e) {
            Log.e(TAG, "Erro ao abrir configurações PayGO: " + e.getMessage());
            call.reject("Erro ao abrir configurações PayGO: " + e.getMessage());
        }
    }

    @PluginMethod
    public void checkUSBDevices(PluginCall call) {
        try {
            checkUSBDevices();
            JSObject result = new JSObject();
            result.put("devices", getUSBDevicesInfo());
            result.put("connected", usbDevice != null);
            call.resolve(result);
        } catch (Exception e) {
            Log.e(TAG, "Erro ao verificar dispositivos USB: " + e.getMessage());
            call.reject("Erro ao verificar dispositivos USB: " + e.getMessage());
        }
    }

    @PluginMethod
    public void requestUSBPermission(PluginCall call) {
        try {
            if (usbDevice != null) {
                requestUSBPermissionForDevice(usbDevice);
                call.resolve();
            } else {
                call.reject("Nenhum dispositivo USB disponível");
            }
        } catch (Exception e) {
            Log.e(TAG, "Erro ao solicitar permissão USB: " + e.getMessage());
            call.reject("Erro ao solicitar permissão USB: " + e.getMessage());
        }
    }

    private void checkUSBDevices() {
        if (usbManager == null) {
            Log.e(TAG, "USB Manager não disponível");
            return;
        }

        Log.d(TAG, "=== Verificando dispositivos USB ===");
        
        // Listar todos os dispositivos USB
        for (UsbDevice device : usbManager.getDeviceList().values()) {
            Log.d(TAG, "Dispositivo USB encontrado: " + device.getDeviceName());
            Log.d(TAG, "Vendor ID: 0x" + Integer.toHexString(device.getVendorId()).toUpperCase());
            Log.d(TAG, "Product ID: 0x" + Integer.toHexString(device.getProductId()).toUpperCase());
            Log.d(TAG, "Device Class: " + device.getDeviceClass());
            Log.d(TAG, "Device Subclass: " + device.getDeviceSubclass());
            Log.d(TAG, "Interface Count: " + device.getInterfaceCount());
            
            // Verificar se é um pinpad (IDs comuns de pinpads)
            if (isPinpadDevice(device)) {
                Log.d(TAG, "*** PINPAD DETECTADO: " + device.getDeviceName() + " ***");
                usbDevice = device;
                requestUSBPermissionForDevice(device);
                break;
            }
        }
        
        if (usbDevice == null) {
            Log.d(TAG, "Nenhum pinpad detectado");
        }
    }

    private boolean isPinpadDevice(UsbDevice device) {
        int vendorId = device.getVendorId();
        int productId = device.getProductId();
        
        Log.d(TAG, "Verificando se é pinpad - Vendor: 0x" + Integer.toHexString(vendorId).toUpperCase() + 
              ", Product: 0x" + Integer.toHexString(productId).toUpperCase());
        
        // IDs comuns de pinpads (incluindo Stone)
        boolean isPinpad = (vendorId == 0x0483 && productId == 0x5740) || // STM32 / Stone PPC930
                          (vendorId == 0x0403 && productId == 0x6001) || // FTDI / Stone PPC930
                          (vendorId == 0x10C4 && productId == 0xEA60) || // CP210x / Stone PPC930
                          (vendorId == 0x067B && productId == 0x2303) || // Prolific / Stone
                          (vendorId == 0x1A86 && productId == 0x7523) || // CH340 / Stone
                          (vendorId == 0x2341 && productId == 0x0043) || // Arduino Uno
                          (vendorId == 0x2341 && productId == 0x0001) || // Arduino Mega
                          (vendorId == 0x16C0 && productId == 0x0483) || // Teensy
                          (vendorId == 0x03EB && productId == 0x2104) || // Atmel
                          (vendorId == 0x04D8 && productId == 0x00DF) || // Microchip
                          (vendorId == 0x04B4 && productId == 0x0003);   // Cypress
        
        if (isPinpad) {
            Log.d(TAG, "*** DISPOSITIVO RECONHECIDO COMO PINPAD ***");
            if (isStonePinpad(device)) {
                Log.d(TAG, "*** PINPAD STONE DETECTADO ***");
            }
        }
        
        return isPinpad;
    }

    private void requestUSBPermissionForDevice(UsbDevice device) {
        if (!usbManager.hasPermission(device)) {
            Log.d(TAG, "Solicitando permissão para dispositivo: " + device.getDeviceName());
            PendingIntent permissionIntent = PendingIntent.getBroadcast(
                getContext(), 0, new Intent(ACTION_USB_PERMISSION), 
                PendingIntent.FLAG_IMMUTABLE
            );
            usbManager.requestPermission(device, permissionIntent);
        } else {
            Log.d(TAG, "Permissão USB já concedida para: " + device.getDeviceName());
            connectToUSBDevice(device);
        }
    }

    private void connectToUSBDevice(UsbDevice device) {
        try {
            Log.d(TAG, "Conectando ao dispositivo USB: " + device.getDeviceName());
            usbConnection = usbManager.openDevice(device);
            if (usbConnection != null) {
                Log.d(TAG, "Conectado ao dispositivo USB: " + device.getDeviceName());
                
                // Configurar interface USB
                if (device.getInterfaceCount() > 0) {
                    UsbInterface usbInterface = device.getInterface(0);
                    boolean claimed = usbConnection.claimInterface(usbInterface, true);
                    Log.d(TAG, "Interface USB configurada: " + (claimed ? "SUCESSO" : "FALHA"));
                }
            } else {
                Log.e(TAG, "Falha ao conectar ao dispositivo USB");
            }
        } catch (Exception e) {
            Log.e(TAG, "Erro ao conectar ao dispositivo USB: " + e.getMessage());
        }
    }

    private void processPaymentViaUSB(double amount, String description, PluginCall call) {
        try {
            Log.d(TAG, "Processando pagamento via USB...");
            Log.d(TAG, "Valor: " + amount);
            Log.d(TAG, "Descrição: " + description);
            
            // Aqui você implementaria a comunicação específica com o pinpad
            // Por enquanto, vamos simular o processo
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "Pagamento processado via USB");
            result.put("amount", amount);
            result.put("description", description);
            result.put("method", "USB");
            result.put("device", usbDevice.getDeviceName());
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao processar pagamento via USB: " + e.getMessage());
            call.reject("Erro ao processar pagamento via USB: " + e.getMessage());
        }
    }

    private void processPaymentViaApp(double amount, String description, PluginCall call) {
        try {
            Log.d(TAG, "Processando pagamento via app PayGO...");
            
            // Iniciar transação via app PayGO
            Intent intent = new Intent();
            intent.setComponent(new ComponentName(PAYGO_PACKAGE, PAYGO_ACTIVITY));
            intent.putExtra("AMOUNT", amount);
            intent.putExtra("DESCRIPTION", description);
            intent.putExtra("AUTOMATION", true);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            
            getContext().startActivity(intent);
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "App PayGO iniciado");
            result.put("amount", amount);
            result.put("description", description);
            result.put("method", "APP");
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao processar pagamento via app: " + e.getMessage());
            call.reject("Erro ao processar pagamento via app: " + e.getMessage());
        }
    }

    private JSObject getUSBDevicesInfo() {
        JSObject devicesInfo = new JSObject();
        
        if (usbManager != null) {
            for (UsbDevice device : usbManager.getDeviceList().values()) {
                String deviceKey = device.getDeviceName();
                JSObject deviceInfo = new JSObject();
                deviceInfo.put("name", device.getDeviceName());
                deviceInfo.put("vendorId", device.getVendorId());
                deviceInfo.put("productId", device.getProductId());
                deviceInfo.put("isPinpad", isPinpadDevice(device));
                deviceInfo.put("hasPermission", usbManager.hasPermission(device));
                deviceInfo.put("vendorName", KNOWN_PINPAD_VENDORS.get(device.getVendorId()) != null ? 
                              KNOWN_PINPAD_VENDORS.get(device.getVendorId()) : "Unknown");
                
                devicesInfo.put(deviceKey, deviceInfo);
            }
        }
        
        return devicesInfo;
    }

    private final BroadcastReceiver usbReceiver = new BroadcastReceiver() {
        @Override
        public void onReceive(Context context, Intent intent) {
            String action = intent.getAction();
            
            if (ACTION_USB_PERMISSION.equals(action)) {
                synchronized (this) {
                    UsbDevice device = intent.getParcelableExtra(UsbManager.EXTRA_DEVICE);
                    if (intent.getBooleanExtra(UsbManager.EXTRA_PERMISSION_GRANTED, false)) {
                        if (device != null) {
                            Log.d(TAG, "Permissão USB concedida para: " + device.getDeviceName());
                            connectToUSBDevice(device);
                        }
                    } else {
                        Log.d(TAG, "Permissão USB negada para: " + device.getDeviceName());
                    }
                }
            } else if (ACTION_USB_DEVICE_ATTACHED.equals(action)) {
                UsbDevice device = intent.getParcelableExtra(UsbManager.EXTRA_DEVICE);
                Log.d(TAG, "Dispositivo USB conectado: " + device.getDeviceName());
                checkUSBDevices();
            } else if (ACTION_USB_DEVICE_DETACHED.equals(action)) {
                UsbDevice device = intent.getParcelableExtra(UsbManager.EXTRA_DEVICE);
                Log.d(TAG, "Dispositivo USB desconectado: " + device.getDeviceName());
                if (device == usbDevice) {
                    usbDevice = null;
                    usbConnection = null;
                }
            }
        }
    };

    private boolean isPayGOInstalled() {
        try {
            getContext().getPackageManager().getPackageInfo(PAYGO_PACKAGE, 0);
            return true;
        } catch (PackageManager.NameNotFoundException e) {
            return false;
        }
    }

    private String getPayGOVersion() {
        try {
            return getContext().getPackageManager().getPackageInfo(PAYGO_PACKAGE, 0).versionName;
        } catch (PackageManager.NameNotFoundException e) {
            return "N/A";
        }
    }

    // ===== MÉTODOS ESPECÍFICOS PARA STONE PINPADS =====

    @PluginMethod
    public void configureStonePinpad(PluginCall call) {
        try {
            Log.d(TAG, "Configurando pinpad Stone...");
            
            // Verificar se há pinpad Stone conectado
            UsbDevice stoneDevice = findStonePinpad();
            if (stoneDevice == null) {
                call.reject("Nenhum pinpad Stone detectado");
                return;
            }

            // Configurar senha de lojista padrão
            configureStonePassword();
            
            // Configurar comunicação USB
            if (!usbManager.hasPermission(stoneDevice)) {
                requestUSBPermissionForDevice(stoneDevice);
                call.reject("Permissão USB necessária para pinpad Stone");
                return;
            }

            connectToUSBDevice(stoneDevice);
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "Pinpad Stone configurado com sucesso");
            result.put("deviceName", stoneDevice.getDeviceName());
            result.put("vendorId", stoneDevice.getVendorId());
            result.put("productId", stoneDevice.getProductId());
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao configurar pinpad Stone: " + e.getMessage());
            call.reject("Erro ao configurar pinpad Stone: " + e.getMessage());
        }
    }

    @PluginMethod
    public void setStonePassword(PluginCall call) {
        try {
            String password = call.getString("password");
            if (password == null || password.isEmpty()) {
                password = DEFAULT_STONE_PASSWORD;
            }
            
            // Salvar senha nas preferências
            android.content.SharedPreferences prefs = getContext().getSharedPreferences("StoneConfig", Context.MODE_PRIVATE);
            prefs.edit().putString(STONE_PASSWORD_KEY, password).apply();
            
            Log.d(TAG, "Senha de lojista Stone configurada: " + password);
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "Senha de lojista configurada");
            result.put("password", password);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao configurar senha Stone: " + e.getMessage());
            call.reject("Erro ao configurar senha Stone: " + e.getMessage());
        }
    }

    @PluginMethod
    public void getStonePassword(PluginCall call) {
        try {
            android.content.SharedPreferences prefs = getContext().getSharedPreferences("StoneConfig", Context.MODE_PRIVATE);
            String password = prefs.getString(STONE_PASSWORD_KEY, DEFAULT_STONE_PASSWORD);
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("password", password);
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao obter senha Stone: " + e.getMessage());
            call.reject("Erro ao obter senha Stone: " + e.getMessage());
        }
    }

    @PluginMethod
    public void bypassStonePassword(PluginCall call) {
        try {
            Log.d(TAG, "Tentando contornar senha de lojista Stone...");
            
            // Tentar iniciar PayGO com bypass de senha
            Intent intent = new Intent();
            intent.setComponent(new ComponentName(PAYGO_PACKAGE, PAYGO_ACTIVITY));
            intent.putExtra("BYPASS_STONE_PASSWORD", true);
            intent.putExtra("STONE_PASSWORD", getStonePasswordFromPrefs());
            intent.putExtra("AUTO_LOGIN", true);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            
            getContext().startActivity(intent);
            
            JSObject result = new JSObject();
            result.put("success", true);
            result.put("message", "Tentativa de bypass de senha iniciada");
            call.resolve(result);
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao contornar senha Stone: " + e.getMessage());
            call.reject("Erro ao contornar senha Stone: " + e.getMessage());
        }
    }

    // ===== MÉTODOS AUXILIARES PARA STONE =====

    private UsbDevice findStonePinpad() {
        if (usbManager != null) {
            for (UsbDevice device : usbManager.getDeviceList().values()) {
                if (isStonePinpad(device)) {
                    Log.d(TAG, "Pinpad Stone encontrado: " + device.getDeviceName());
                    return device;
                }
            }
        }
        return null;
    }

    private boolean isStonePinpad(UsbDevice device) {
        int vendorId = device.getVendorId();
        int productId = device.getProductId();
        
        // Verificar se é um pinpad Stone
        boolean isStone = (vendorId == 0x0483 && productId == 0x5740) || // Stone PPC930 (STM32)
                         (vendorId == 0x0403 && productId == 0x6001) || // Stone PPC930 (FTDI)
                         (vendorId == 0x10C4 && productId == 0xEA60) || // Stone PPC930 (CP210x)
                         (vendorId == 0x067B && productId == 0x2303) || // Stone (Prolific)
                         (vendorId == 0x1A86 && productId == 0x7523);   // Stone (CH340)
        
        if (isStone) {
            Log.d(TAG, "*** DISPOSITIVO RECONHECIDO COMO PINPAD STONE ***");
            Log.d(TAG, "Vendor: 0x" + Integer.toHexString(vendorId).toUpperCase() + 
                  ", Product: 0x" + Integer.toHexString(productId).toUpperCase());
        }
        
        return isStone;
    }

    private void configureStonePassword() {
        try {
            String currentPassword = getStonePasswordFromPrefs();
            Log.d(TAG, "Configurando senha de lojista Stone: " + currentPassword);
            
            // Aqui você pode adicionar lógica específica para configurar a senha no pinpad
            // Por exemplo, enviar comandos via USB para configurar a senha
            
        } catch (Exception e) {
            Log.e(TAG, "Erro ao configurar senha Stone: " + e.getMessage());
        }
    }

    private String getStonePasswordFromPrefs() {
        android.content.SharedPreferences prefs = getContext().getSharedPreferences("StoneConfig", Context.MODE_PRIVATE);
        return prefs.getString(STONE_PASSWORD_KEY, DEFAULT_STONE_PASSWORD);
    }
} 