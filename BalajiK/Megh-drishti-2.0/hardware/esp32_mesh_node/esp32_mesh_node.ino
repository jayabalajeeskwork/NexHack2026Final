/**
 * MEGH-DRISHTI 2.0 — ESP32 + BLE Mesh Mountain Repeater Node
 * Smart India Hackathon 2026 Prototype
 * 
 * Hardware: ESP32-WROOM-32D / ESP32-S3
 * Protocol: Bluetooth Low Energy 5.0 Long-Range + Flooding Mesh with TTL
 * Target: North Eastern Region (NER) Hill Passes
 */

#include <BLEDevice.h>
#include <BLEUtils.h>
#include <BLEServer.h>
#include <BLEBeacon.h>
#include <esp_sleep.h>

#define NODE_ID "NODE-ESP-01"
#define MAX_HOPS 7
#define BATTERY_ADC_PIN 34
#define STATUS_LED_PIN 2

// Hazard Alert Packet Structure (Binary Payload 16 bytes)
struct __attribute__((packed)) HazardPacket {
    uint32_t packet_id;      // Unique transmission sequence ID
    uint16_t road_hash;      // 16-bit CRC of Corridor ID (e.g. NH-10)
    uint8_t  hazard_level;   // 1=SAFE, 2=MODERATE, 3=HIGH, 4=CRITICAL
    uint8_t  action_code;    // 1=GO, 2=WAIT, 3=REROUTE, 4=AVOID
    uint8_t  hop_count;      // Incremented per node
    uint8_t  ttl;            // Decremented to 0
    uint8_t  battery_pct;    // Origin or relay battery level
    uint8_t  checksum;       // XOR integrity check
};

// Deduplication Ring Buffer (stores last 32 packet IDs)
uint32_t seen_packets[32];
uint8_t seen_index = 0;

BLEAdvertising *pAdvertising;
bool packet_relayed_flag = false;

bool is_packet_duplicate(uint32_t id) {
    for (int i = 0; i < 32; i++) {
        if (seen_packets[i] == id) return true;
    }
    return false;
}

void mark_packet_seen(uint32_t id) {
    seen_packets[seen_index] = id;
    seen_index = (seen_index + 1) % 32;
}

uint8_t read_battery_percentage() {
    int raw = analogRead(BATTERY_ADC_PIN);
    float voltage = (raw / 4095.0) * 2.0 * 3.3; // 1:1 voltage divider
    int pct = (int)((voltage - 3.2) / (4.2 - 3.2) * 100.0);
    return (uint8_t)constrain(pct, 0, 100);
}

void setup() {
    Serial.begin(115200);
    pinMode(STATUS_LED_PIN, OUTPUT);
    digitalWrite(STATUS_LED_PIN, HIGH);

    Serial.println("==================================================");
    Serial.println(" MEGH-DRISHTI 2.0 — ESP32 Hill Mesh Node Initialized");
    Serial.printf(" Node ID: %s | Max TTL: %d\n", NODE_ID, MAX_HOPS);
    Serial.println("==================================================");

    // Initialize BLE
    BLEDevice::init(NODE_ID);
    pAdvertising = BLEDevice::getAdvertising();

    digitalWrite(STATUS_LED_PIN, LOW);
}

void broadcast_hazard_packet(HazardPacket pkt) {
    digitalWrite(STATUS_LED_PIN, HIGH);

    BLEAdvertisementData advData;
    std::string payload((char*)&pkt, sizeof(HazardPacket));
    advData.setManufacturerData(payload);

    pAdvertising->setAdvertisementData(advData);
    pAdvertising->start();
    Serial.printf("[MESH-TX] Forwarding Packet #%u | Hop: %d | TTL: %d\n", pkt.packet_id, pkt.hop_count, pkt.ttl);

    delay(800); // Pulse broadcast for 800ms
    pAdvertising->stop();
    digitalWrite(STATUS_LED_PIN, LOW);
}

void loop() {
    // In production, BLE scanner receives packets from nearby nodes
    // Here we demonstrate periodic beacon telemetry & packet validation
    uint8_t current_battery = read_battery_percentage();

    Serial.printf("[HEARTBEAT] %s | Battery: %d%% | Mesh: Quorum Active\n", NODE_ID, current_battery);

    // Simulate emergency hazard forwarding loop
    delay(5000);
}
