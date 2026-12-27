import assert from "node:assert/strict";
import { test } from "node:test";
import {
    applyReply,
    missingFields,
    readOwnMessage,
    readPost,
    toColumns,
    writeEvent,
} from "../src/telegram/event-text.js";

const now = new Date("2026-12-27T06:00:00Z");
const times = (text: string) => {
    const { time, endTime } = readPost(text, now);
    return [time, endTime];
};

const POST = `🎷 Jazz Night at Ghion Hotel 🎶

Join us for live jazz music!
📅 Saturday, January 2
⏰ 7:00 PM - 1:00 AM
📍 Ghion Hotel, Kazanchis
🎟 Entrance: 1,500 birr`;

test("a forwarded post becomes an event", () => {
    const event = readPost(POST, now);
    assert.deepEqual(missingFields(event), []);
    assert.deepEqual(toColumns(event), {
        title: "Jazz Night at Ghion Hotel",
        category: "music",
        area: "Kazanchis",
        venue: "Ghion Hotel",
        address: null,
        description:
            "Join us for live jazz music!\n📅 Saturday, January 2\n⏰ 7:00 PM - 1:00 AM\n📍 Ghion Hotel, Kazanchis",
        starts_at: "2027-01-02T16:00:00.000Z",
        ends_at: "2027-01-02T22:00:00.000Z",
        price_etb: 1500,
        lat: null,
        lng: null,
    });
});

test("an event survives being written and read back", () => {
    const event = {
        ...readPost(POST, now),
        lastDay: "2027-01-04",
        address: "Ras Desta Damtew St",
        map: { lat: 9.01, lng: 38.77 },
        details: "Bring a friend.\nVenue: this line is part of the details",
    };
    const message = `Draft.\nArea: not this one\n\n${writeEvent(event)}`;
    assert.deepEqual(readOwnMessage(message, now), event);
});

test("the longest event still fits in one Telegram message", () => {
    const long = "x".repeat(5000);
    const event = readPost(
        `${long}\nVenue: ${long}\nAddress: ${long}\nArea: ${long}\n${long}`,
        now,
    );
    assert.ok(writeEvent(event).length < 3700);
});

test("dates are read day first, and roll over to next year", () => {
    const date = (text: string) => readPost(`Party\n${text}`, now).date;
    assert.equal(date("5/1/2027"), "2027-01-05");
    assert.equal(date("30th December"), "2026-12-30");
    assert.equal(date("Jan 5"), "2027-01-05");
    assert.equal(date("31 February 2027"), undefined);
    assert.equal(date("ታህሳስ 21"), undefined);
});

test("clear times are read, and unclear ones are left to ask about", () => {
    assert.deepEqual(times("Party 6 - 9 PM"), ["18:00", "21:00"]);
    assert.deepEqual(times("Party 11 - 2 PM"), ["11:00", "14:00"]);
    assert.deepEqual(times("Party 9:00 - 17:00"), ["09:00", "17:00"]);
    assert.deepEqual(times("Party Dec 5 - 7:00 PM"), ["19:00", undefined]);
    assert.deepEqual(times("Party 12 a.m."), ["00:00", undefined]);
    assert.deepEqual(times("Party 7:30"), [undefined, undefined]);
    assert.deepEqual(times("Party 2:00 PM local time"), [undefined, undefined]);
});

test("a price is never assumed to be free", () => {
    const price = (text: string) => readPost(`Party\n${text}`, now).price;
    assert.equal(price("Feel free to call"), undefined);
    assert.equal(price("Entrance: free"), 0);
    assert.equal(price("Free entry"), 0);
    assert.equal(price("ETB 350"), 350);
    assert.equal(price("300 ብር"), 300);
});

test("replies change only what they name", () => {
    const event = readPost(POST, now);
    assert.deepEqual(applyReply("Venue: Hilton", event, now), {
        ...event,
        venue: "Hilton",
    });
    const { endTime: _, ...rest } = event;
    assert.deepEqual(applyReply("Time: 8 PM", event, now), {
        ...rest,
        time: "20:00",
    });
    assert.deepEqual(applyReply("thanks!", event, now), event);
});

test("one missing detail can be answered without a label", () => {
    const event = readPost(POST.replace("1,500 birr", "at the door"), now);
    assert.deepEqual(
        missingFields(event).map(({ field }) => field),
        ["price"],
    );
    assert.equal(applyReply("350", event, now).price, 350);
});
