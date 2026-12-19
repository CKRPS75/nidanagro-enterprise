/*
 * NidanAgro (निदान ॲग्रो) - Canopy Microclimate Edge Telemetry Node
 * Hardware: ESP32 NodeMCU + DHT22 (Temp/RH) + Resistive Leaf Wetness Sensor
 */

#include <WiFi.h>
#include <HTTPClient.h>
#include "DHT.h"

#define DHTPIN 4
#define DHTTYPE DHT22
#define LEAF_WETNESS_PIN 34
#define BATTERY_PIN 35

const char* ssid = "FARM_GATEWAY_SSID";
const char* password = "FARM_GATEWAY_PASSWORD";
const char* serverUrl = "http://localhost:8000/api/v1/telemetry";
const char* plotId = "nashik";

DHT dht(DHTPIN, DHTTYPE);
float cumulativeWetHours = 0.0;

void setup() {
  Serial.begin(115200);
  dht.begin();
  pinMode(LEAF_WETNESS_PIN, INPUT);
  pinMode(BATTERY_PIN, INPUT);

  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
  }
}

void loop() {
  float humidity = dht.readHumidity();
  float temperature = dht.readTemperature();
  int rawWetness = analogRead(LEAF_WETNESS_PIN);
  float batteryVoltage = (analogRead(BATTERY_PIN) / 4095.0) * 3.3 * 2.0;

  if (rawWetness < 2200) {
    cumulativeWetHours += 0.25;
  } else {
    cumulativeWetHours = 0.0;
  }

  if (!isnan(humidity) && !isnan(temperature) && WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    String payload = "{\"plot_id\":\"" + String(plotId) +
                     "\",\"temp\":" + String(temperature, 1) +
                     ",\"rh\":" + String(humidity, 1) +
                     ",\"wet\":" + String(cumulativeWetHours, 2) +
                     ",\"battery_v\":" + String(batteryVoltage, 2) + "}";

    http.POST(payload);
    http.end();
  }

  delay(900000); // 15-minute telemetry cycle
}
