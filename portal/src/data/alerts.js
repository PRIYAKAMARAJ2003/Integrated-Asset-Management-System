const alerts = [

    {

        id: 1,

        alertId: "ALT001",

        assetId: "A001",

        assetName: "Excavator-01",

        message: "High Temperature",

        severity: "Critical",

        status: "Active",

        time: "2026-07-14 10:15",

        temperature: 89,

        vibration: 2.4,

        power: 640,

        fuel: "-",

        rootCause: "Engine Overheating",

        recommendation: "Inspect cooling system immediately."

    },

    {

        id: 2,

        alertId: "ALT002",

        assetId: "A004",

        assetName: "Generator-01",

        message: "High Vibration",

        severity: "Warning",

        status: "Active",

        time: "2026-07-14 10:20",

        temperature: 60,

        vibration: 3.5,

        power: 480,

        fuel: "-",

        rootCause: "Loose Shaft",

        recommendation: "Inspect shaft alignment."

    },

    {

        id: 3,

        alertId: "ALT003",

        assetId: "A002",

        assetName: "Truck-04",

        message: "Low Fuel",

        severity: "Warning",

        status: "Resolved",

        time: "2026-07-14 10:35",

        temperature: 42,

        vibration: 0.9,

        power: "-",

        fuel: 8,

        rootCause: "Fuel Tank Low",

        recommendation: "Refuel vehicle."

    }

];

export default alerts;