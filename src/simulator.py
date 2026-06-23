import paho.mqtt.client as mqtt
import random
import time
import json

BROKER = "localhost"
PORT = 1883
TOPIC = "smartparking/slots"

PARKING_LOTS = {
    "1": 5,
    "2": 5,
    "3": 5,
}

def on_connect(client, userdata, flags, reason_code, properties):
    if reason_code == 0:
        print("✅ Connected to Mosquitto MQTT Broker!")
    else:
        print(f"❌ Connection failed: {reason_code}")

def on_publish(client, userdata, mid, reason_code, properties):
    print(f"📡 Data published successfully!")

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.on_connect = on_connect
client.on_publish = on_publish

print("🔌 Connecting to MQTT Broker...")
client.connect(BROKER, PORT, 60)
client.loop_start()

print("🚗 Smart Parking IoT Simulator Started...")
print("📡 Publishing sensor data every 5 seconds...")
print("Press Ctrl+C to stop\n")

try:
    while True:
        for lot_id, total_spaces in PARKING_LOTS.items():
            for space_no in range(1, total_spaces + 1):
                
                # Simulate IR sensor reading
                # 70% chance occupied, 30% chance free (realistic simulation)
                is_occupied = random.choices(
                    [True, False], 
                    weights=[70, 30]
                )[0]
                
                # Create sensor data payload
                sensor_data = {
                    "lot_id": lot_id,
                    "space_no": space_no,
                    "is_occupied": is_occupied,
                    "sensor_type": "IR",
                    "timestamp": time.strftime("%Y-%m-%d %H:%M:%S")
                }
                
                # Publish to MQTT broker
                payload = json.dumps(sensor_data)
                client.publish(TOPIC, payload)
                
                status = "🔴 OCCUPIED" if is_occupied else "🟢 FREE"
                print(f"Lot {lot_id} | Space {space_no} | {status} | {sensor_data['timestamp']}")
                
                time.sleep(0.5)  # Small delay between each slot
        
        print("\n⏳ Waiting 5 seconds before next sensor reading...\n")
        time.sleep(5)

except KeyboardInterrupt:
    print("\n🛑 Simulator stopped!")
    client.loop_stop()
    client.disconnect()