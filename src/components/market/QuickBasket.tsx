"use client";

import { useId, useState } from "react";
import { DISHES, scaleIngredient } from "@/data/supermarket";

/** Pick a dish and how many people are eating, and get a shopping list to copy. */
export function QuickBasket() {
  const dishId = useId();
  const peopleId = useId();
  const [dishName, setDishName] = useState(DISHES[0].name);
  const [people, setPeople] = useState(4);
  const [copyMessage, setCopyMessage] = useState("");

  const dish = DISHES.find((candidate) => candidate.name === dishName) ?? DISHES[0];
  const list = dish.items.map(([name, amount, unit]) => ({ name, amount: scaleIngredient(amount, unit, people) }));

  async function copyList() {
    const text = [`${dish.name} for ${people}`, ...list.map((item) => `- ${item.name}: ${item.amount}`)].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("List copied.");
    } catch {
      setCopyMessage("Copying is blocked here. Select the list and copy it by hand.");
    }
  }

  return (
    <div className="two">
      <div className="card">
        <div className="field">
          <label htmlFor={dishId}>Dish</label>
          <select id={dishId} value={dishName} onChange={(event) => setDishName(event.target.value)}>
            {DISHES.map((option) => (
              <option key={option.name}>{option.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={peopleId}>
            People eating <b className="num">{people}</b>
          </label>
          <input
            type="range"
            id={peopleId}
            min={1}
            max={12}
            value={people}
            onChange={(event) => setPeople(Number(event.target.value))}
          />
        </div>
        <p className="note">{dish.note}</p>
      </div>

      <div className="card">
        <ul className="list">
          {list.map((item) => (
            <li key={item.name}>
              <span>{item.name}</span>
              <span className="num">{item.amount}</span>
            </li>
          ))}
        </ul>
        <button className="btn ghost" type="button" onClick={copyList}>
          Copy list
        </button>{" "}
        <span className="status" role="status">
          {copyMessage}
        </span>
      </div>
    </div>
  );
}
