import paho.mqtt.client as mqtt
import mysql.connector
import json

BROKER = "localhost"
PORT = 1883
TOPIC = "smartparking/slots"

def get_db_connection():
    return mysql.connector.connect(
        user='root',
        password='mysql123',
        host='localhost',
        database='smart_parking_db'
    )

def update_parking_space(lot_id, space_no, is_occupied):
    try:
        cnx = get_db_connection()
        cursor = cnx.cursor()
        query = """UPDATE Parking_Space 
                   SET Is_occupied = %s 
                   WHERE LID = %s AND Space_no = %s"""
        cursor.execute(query, (is_occupied, lot_id, space_no))
        cnx.commit()
        status = "🔴 OCCUPIED" if is_occupied else "🟢 FREE"
        print(f"✅ DB Updated → Lot {lot_id} | Space {space_no} | {status}")
        cursor.close()
        cnx.close()
    except Exception as e:
        print(f"❌ DB Error: {e}")

def on_connect(client, userdata, flags, reason_code, properties):
    if reason_code == 0:
        print("✅ MQTT Handler Connected to Broker!")
        client.subscribe(TOPIC)
        print(f"📡 Subscribed to topic: {TOPIC}")
    else:
        print(f"❌ Connection failed: {reason_code}")

def on_message(client, userdata, msg):
    try:
        data = json.loads(msg.payload.decode())
        lot_id = data['lot_id']
        space_no = data['space_no']
        is_occupied = data['is_occupied']
        timestamp = data['timestamp']
        print(f"\n📨 Sensor Data Received:")
        print(f"   Lot: {lot_id} | Space: {space_no} | Occupied: {is_occupied} | Time: {timestamp}")
        update_parking_space(lot_id, space_no, is_occupied)
    except Exception as e:
        print(f"❌ Message Error: {e}")

client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
client.on_connect = on_connect
client.on_message = on_message

print("🔌 Starting MQTT Handler...")
print("📡 Waiting for sensor data from simulator...\n")

try:
    client.connect(BROKER, PORT, 60)
    client.loop_forever()
except KeyboardInterrupt:
    print("\n🛑 MQTT Handler stopped!")
    client.disconnect()
except Exception as e:
    print(f"❌ Error: {e}")