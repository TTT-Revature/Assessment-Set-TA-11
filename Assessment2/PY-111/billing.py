#PY-111 Task 1
def units_consumed(prev, curr) -> int:
    try:
        prev, curr = int(prev), int(curr)
    except (TypeError, ValueError) as exc:
        raise ValueError("Readings must be positive numbers") from exc
    if curr < prev:
        raise ValueError(f"Current Reading {curr} is lower than Previous Reading {prev}")
    return curr - prev

#PY-111 Task 2
def energy_charge(category, units) -> float:
    if category == "domestic":
        if units <= category["slabs"][0][0]:
            return round(units * category["slabs"][0][1], 2)
        elif units <= category["slabs"][1][0]:
            return round((category["slabs"][0][0] * category["slabs"][0][1] +
                          (units - category["slabs"][0][0]) * category["slabs"][1][1]), 2)
        elif units <= category["slabs"][2][0]:
            return round((category["slabs"][0][0] * category["slabs"][0][1] +
                          (category["slabs"][1][0] - category["slabs"][0][0]) * category["slabs"][1][1] +
                          (units - category["slabs"][1][0]) * category["slabs"][2][1]), 2)
        else:
            return round((category["slabs"][0][0] * category["slabs"][0][1] +
                          (category["slabs"][1][0] - category["slabs"][0][0]) * category["slabs"][1][1] +
                          (category["slabs"][2][0] - category["slabs"][1][0]) * category["slabs"][2][1] +
                          (units - category["slabs"][2][0]) * category["slabs"][3][1]), 2)
    elif category == "commercial":
        if units <= category["slabs"][0][0]:
            return round(units * category["slabs"][0][1], 2)
        else:
            return round((category["slabs"][0][0] * category["slabs"][0][1] +
                          (units - category["slabs"][0][0]) * category["slabs"][1][1]), 2)

#PY-111 Task 3
from datetime import datetime
def calculate_bill(category, prev_reading, curr_reading, due_date, paid_date=None):
    units = units_consumed(prev_reading, curr_reading)
    charge = energy_charge(category, units) + category["fixed"]

    if paid_date is None:
        return "OUTSTANDING"

    if isinstance(due_date, str):
        due_date = datetime.strptime(due_date, "%Y-%m-%d")
    if isinstance(paid_date, str):
        paid_date = datetime.strptime(paid_date, "%Y-%m-%d")

    if paid_date > due_date:
        days_late = (paid_date - due_date).days
        started_weeks = (days_late + 6) // 7
        late_fee = min(charge * 0.02 * started_weeks, 250)
        total_bill = charge + late_fee
    else:
        total_bill = charge

    return round(total_bill, 2)