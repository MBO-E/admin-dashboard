import { formatDate } from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import { Paper, Stack } from "@mui/material";
import { useEffect, useState } from "react";
import Header from "../../components/Header";
import "./calender.css";
import { INITIAL_EVENTS, createEventId } from "./event-utils";

const STORAGE_KEY = "fullcalendar-events";

export default function Calendar() {
  const [currentEvents, setCurrentEvents] = useState([]);

  const [events, setEvents] = useState(() => {
    try {
      const storedEvents = localStorage.getItem(STORAGE_KEY);
      const parsedEvents = storedEvents
        ? JSON.parse(storedEvents)
        : INITIAL_EVENTS;

      return parsedEvents.map((event) => ({
        ...event,
        id: event.id || createEventId(),
      }));
    } catch (error) {
      console.error("Failed to load events:", error);
      return INITIAL_EVENTS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }, [events]);

  function handleDateSelect(selectInfo) {
    const title = prompt("Please enter a new title for your event");
    selectInfo.view.calendar.unselect();

    if (title) {
      const newEvent = {
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay,
      };

      setEvents((prev) => [...prev, newEvent]);
    }
  }

  function handleEventClick(clickInfo) {
    if (
      confirm(
        `Are you sure you want to delete the event '${clickInfo.event.title}'`,
      )
    ) {
      setEvents((prev) =>
        prev.filter((event) => event.id !== clickInfo.event.id),
      );
    }
  }

  function handleEventChange(changeInfo) {
    const updatedEvent = {
      id: changeInfo.event.id,
      title: changeInfo.event.title,
      start: changeInfo.event.startStr,
      end: changeInfo.event.endStr,
      allDay: changeInfo.event.allDay,
    };

    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === updatedEvent.id ? { ...event, ...updatedEvent } : event,
      ),
    );
  }

  function handleEvents(events) {
    setCurrentEvents(events);
  }

  return (
    <>
      <Header title="Calendar" info="Manage your calendar events" />
      <Stack direction="row" className="demo-app">
        <Sidebar currentEvents={currentEvents} />

        <div className="demo-app-main">
          <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            initialView="dayGridMonth"
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            events={events}
            select={handleDateSelect}
            eventClick={handleEventClick}
            eventDrop={handleEventChange}
            eventResize={handleEventChange}
            eventContent={renderEventContent}
            eventsSet={handleEvents}
          />
        </div>
      </Stack>
    </>
  );
}

function renderEventContent(eventInfo) {
  return (
    <>
      <b>{eventInfo.timeText}</b> <i>{eventInfo.event.title}</i>
    </>
  );
}

function Sidebar({ currentEvents }) {
  return (
    <Paper className="demo-app-sidebar">
      <h2 style={{ textAlign: "center" }}>
        All Events ({currentEvents.length})
      </h2>
      <ul>
        {currentEvents.map((event) => (
          <SidebarEvent key={event.id} event={event} />
        ))}
      </ul>
    </Paper>
  );
}

function SidebarEvent({ event }) {
  return (
    <li>
      <b>
        {formatDate(event.start, {
          year: "numeric",
          month: "short",
          day: "numeric",
        })}
      </b>{" "}
      <i>{event.title}</i>
    </li>
  );
}
