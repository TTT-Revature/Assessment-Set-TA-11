//MDB-311 Task 1
use complaint_db
switched to db complaint_db
db.tickets.insertMany([ 
{"_id": "TK1001", "consumer_id": "C101", "area": "Tambaram", "category": "POWER_CUT", "priority": "HIGH", 
 "opened": ISODate("2026-12-01T08:10:00Z"), "status": "CLOSED", 
 "history": [{"status": "OPEN", "at": ISODate("2026-12-01T08:10:00Z"), "by": "system"}, 
             {"status": "ASSIGNED", "at": ISODate("2026-12-01T08:40:00Z"), "by": "ravi"}, 
             {"status": "CLOSED", "at": ISODate("2026-12-01T13:10:00Z"), "by": "ravi"}]}, 

{"_id": "TK1002", "consumer_id": "C102", "area": "T Nagar", "category": "BILLING", "priority": "LOW", 
 "opened": ISODate("2026-12-02T10:00:00Z"), "status": "CLOSED", 
 "history": [{"status": "OPEN", "at": ISODate("2026-12-02T10:00:00Z"), "by": "system"}, 
             {"status": "ASSIGNED", "at": ISODate("2026-12-03T09:00:00Z"), "by": "meena"}, 
             {"status": "CLOSED", "at": ISODate("2026-12-06T17:30:00Z"), "by": "meena"}]}, 

{"_id": "TK1003", "consumer_id": "C103", "area": "Adyar", "category": "VOLTAGE", "priority": "MEDIUM", 
 "opened": ISODate("2026-12-05T19:20:00Z"), "status": "ASSIGNED", 
 "history": [{"status": "OPEN", "at": ISODate("2026-12-05T19:20:00Z"), "by": "system"}, 
             {"status": "ASSIGNED", "at": ISODate("2026-12-06T09:00:00Z"), "by": "arjun"}]}, 

{"_id": "TK1004", "consumer_id": "C101", "area": "Tambaram", "category": "POWER_CUT", "priority": "HIGH", 
 "opened": ISODate("2026-12-09T22:05:00Z"), "status": "CLOSED", 
 "history": [{"status": "OPEN", "at": ISODate("2026-12-09T22:05:00Z"), "by": "system"}, 
             {"status": "ASSIGNED", "at": ISODate("2026-12-10T06:30:00Z"), "by": "ravi"}, 
             {"status": "CLOSED", "at": ISODate("2026-12-10T11:45:00Z"), "by": "ravi"}]}, 

{"_id": "TK1005", "consumer_id": "C104", "area": "Tambaram", "category": "METER", "priority": "MEDIUM", 
 "opened": ISODate("2026-12-11T12:00:00Z"), "status": "OPEN", 
 "history": [{"status": "OPEN", "at": ISODate("2026-12-11T12:00:00Z"), "by": "system"}]}, 

{"_id": "TK1006", "consumer_id": "C105", "area": "Adyar", "category": "POWER_CUT", "priority": "HIGH", 
 "opened": ISODate("2026-12-14T07:00:00Z"), "status": "CLOSED", 
 "history": [{"status": "OPEN", "at": ISODate("2026-12-14T07:00:00Z"), "by": "system"}, 
             {"status": "ASSIGNED", "at": ISODate("2026-12-14T07:20:00Z"), "by": "arjun"}, 
             {"status": "CLOSED", "at": ISODate("2026-12-14T09:00:00Z"), "by": "arjun"}], 
 "feedback": {"rating": 2, "comment": "Took too long"}} 
]);
{
  acknowledged: true,
  insertedIds: {
    '0': 'TK1001',
    '1': 'TK1002',
    '2': 'TK1003',
    '3': 'TK1004',
    '4': 'TK1005',
    '5': 'TK1006'
  }
}
db.sla.insertMany([
{"priority": "HIGH", "hours": 4}, 
{"priority": "MEDIUM", "hours": 24}, 
{"priority": "LOW", "hours": 72}
]);
{
  acknowledged: true,
  insertedIds: {
    '0': ObjectId('6b23d464c959c97c3ae23038'),
    '1': ObjectId('6b23d464c959c97c3ae23039'),
    '2': ObjectId('6b23d464c959c97c3ae2303a')
  }
}
db.tickets.createIndex({ status: 1, priority: 1 });
status_1_priority_1
db.tickets.find({
    status: { $in: ["OPEN", "ASSIGNED"] },
    priority: { $in: ["HIGH", "MEDIUM"] }
}).sort({ opened: 1 });
{
  _id: 'TK1003',
  consumer_id: 'C103',
  area: 'Adyar',
  category: 'VOLTAGE',
  priority: 'MEDIUM',
  opened: ISODate('2026-12-05T19:20:00.000Z'),
  status: 'ASSIGNED',
  history: [
    {
      status: 'OPEN',
      at: ISODate('2026-12-05T19:20:00.000Z'),
      by: 'system'
    },
    {
      status: 'ASSIGNED',
      at: ISODate('2026-12-06T09:00:00.000Z'),
      by: 'arjun'
    }
  ]
}
{
  _id: 'TK1005',
  consumer_id: 'C104',
  area: 'Tambaram',
  category: 'METER',
  priority: 'MEDIUM',
  opened: ISODate('2026-12-11T12:00:00.000Z'),
  status: 'OPEN',
  history: [
    {
      status: 'OPEN',
      at: ISODate('2026-12-11T12:00:00.000Z'),
      by: 'system'
    }
  ]
}
db.tickets.find({
    history: {
        $elemMatch: {
            status: "CLOSED",
            by: "ravi"
        }
    }
});
{
  _id: 'TK1001',
  consumer_id: 'C101',
  area: 'Tambaram',
  category: 'POWER_CUT',
  priority: 'HIGH',
  opened: ISODate('2026-12-01T08:10:00.000Z'),
  status: 'CLOSED',
  history: [
    {
      status: 'OPEN',
      at: ISODate('2026-12-01T08:10:00.000Z'),
      by: 'system'
    },
    {
      status: 'ASSIGNED',
      at: ISODate('2026-12-01T08:40:00.000Z'),
      by: 'ravi'
    },
    {
      status: 'CLOSED',
      at: ISODate('2026-12-01T13:10:00.000Z'),
      by: 'ravi'
    }
  ]
}
{
  _id: 'TK1004',
  consumer_id: 'C101',
  area: 'Tambaram',
  category: 'POWER_CUT',
  priority: 'HIGH',
  opened: ISODate('2026-12-09T22:05:00.000Z'),
  status: 'CLOSED',
  history: [
    {
      status: 'OPEN',
      at: ISODate('2026-12-09T22:05:00.000Z'),
      by: 'system'
    },
    {
      status: 'ASSIGNED',
      at: ISODate('2026-12-10T06:30:00.000Z'),
      by: 'ravi'
    },
    {
      status: 'CLOSED',
      at: ISODate('2026-12-10T11:45:00.000Z'),
      by: 'ravi'
    }
  ]
}

//MDB-311 Task 2
db.tickets.updateOne(
    { _id: "TK1005", status: "OPEN" },
    {
        $set: { status: "ASSIGNED" },
        $push: {
            history: {
                status: "ASSIGNED",
                at: ISODate("2026-12-17T11:00:00Z"),
                by: "meena"
            }
        }
    }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.tickets.updateOne(
    { _id: "TK1003", status: "ASSIGNED" },
    {
        $set: { status: "CLOSED" },
        $push: {
            history: {
                status: "CLOSED",
                at: ISODate("2026-12-17T12:00:00Z"),
                by: "arjun"
            }
        }
    }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.tickets.updateOne(
    {
        _id: "TK1001",
        feedback: { $exists: false }
    },
    {
        $set: {
            feedback: {
                rating: 4,
                comment: "Quick fix"
            }
        }
    }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 1,
  modifiedCount: 1,
  upsertedCount: 0
}
db.tickets.updateOne(
    {
        _id: "TK1001",
        feedback: { $exists: false }
    },
    {
        $set: {
            feedback: {
                rating: 4,
                comment: "Quick fix"
            }
        }
    }
);
{
  acknowledged: true,
  insertedId: null,
  matchedCount: 0,
  modifiedCount: 0,
  upsertedCount: 0
}
