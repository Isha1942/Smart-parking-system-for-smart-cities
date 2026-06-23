## Prerequisites

- Node.js (v16 or above)
- Python 3.x
- MySQL Server 8.0
- Mosquitto MQTT Broker
- pip (Python package manager)
- npm (Node package manager)

---

## Installation & Setup

### Step 1 - Database Setup
```sql
CREATE DATABASE smart_parking_db;
```
Import SQL files (PowerShell):
```bash
Get-Content ".\src\sql\database_setup.sql" | mysql -u root -p smart_parking_db
Get-Content ".\src\sql\database_population.sql" | mysql -u root -p smart_parking_db
```

### Step 2 - Configure Database Password
Open `src/app.py` and `src/mqtt_handler.py` and update:
```python
cnx = connect(user='root', password='YOUR_PASSWORD', host='localhost', database='smart_parking_db')
```

### Step 3 - Install Python Dependencies
```bash
pip install flask flask-cors mysql-connector-python paho-mqtt
```

### Step 4 - Install & Start Mosquitto MQTT Broker
Download from https://mosquitto.org/download/
Then start as Administrator:
```bash
net start mosquitto
```

### Step 5 - Run All Services (4 Terminals)

**Terminal 1 - MQTT Handler (IoT Subscriber)**
```bash
cd src
python mqtt_handler.py
```

**Terminal 2 - IoT Sensor Simulator**
```bash
cd src
python simulator.py
```

**Terminal 3 - Flask Backend**
```bash
cd src
python app.py
```
Runs at: http://127.0.0.1:5000

**Terminal 4 - React Frontend**
```bash
npm install
npm start
```
Opens at: http://localhost:3000

---

## IoT Architecture
---

## API Endpoints

| Endpoint                  | Method | Description                  |
|---------------------------|--------|------------------------------|
| /lot/all/                 | GET    | Get all parking lots         |
| /lot/listSpace/           | GET    | List spaces in a lot         |
| /lot/computeIdle/         | GET    | Count idle spaces            |
| /user/check/              | GET    | Check if owner exists        |
| /user/                    | POST   | Register new owner           |
| /vehicle/                 | POST   | Add/check vehicle            |
| /vehicle/park/            | POST   | Park a vehicle               |
| /vehicle/precheckout/     | GET    | Get pre-checkout info        |
| /vehicle/checkout/        | POST   | Check out a vehicle          |

---

## License

MIT License — see LICENSE.md for details.

---

## Acknowledgements

- Material Dashboard 2 React by Creative Tim
- Flask - Python Web Framework
- MySQL - Database Management System
- React.js - Frontend Library
- Mosquitto - MQTT Broker
- Paho MQTT - IoT Communication Library