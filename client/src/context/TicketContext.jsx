
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  getTickets,
  createTicket,
  updateTicket as updateTicketAPI,
  deleteTicket as deleteTicketAPI,
} from "../services/ticketService";

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const initialized = useRef(false);

  // Load tickets from MongoDB
  useEffect(() => {
    if (initialized.current) return;

    initialized.current = true;

    const loadTickets = async () => {
      try {
        setError(null);

        let serverTickets = await getTickets();

        // Migrate existing localStorage tickets
        // if MongoDB is currently empty
        if (serverTickets.length === 0) {
          const savedTickets = JSON.parse(
            localStorage.getItem("supportdesk-tickets") || "[]"
          );

          if (savedTickets.length > 0) {
            for (const ticket of savedTickets) {
              await createTicket(ticket);
            }

            serverTickets = await getTickets();
          }
        }

        setTickets(serverTickets);
      } catch (err) {
        console.error("Error loading tickets:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, []);

  // Save current tickets as a local cache
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        "supportdesk-tickets",
        JSON.stringify(tickets)
      );
    }
  }, [tickets, loading]);

  // Add a new ticket
  const addTicket = async (newTicket) => {
    try {
      const savedTicket = await createTicket(newTicket);

      setTickets((previous) => [
        savedTicket,
        ...previous,
      ]);

      return savedTicket;
    } catch (err) {
      console.error("Error creating ticket:", err);
      throw err;
    }
  };

  // Update an existing ticket
  const updateTicket = async (ticketId, updates) => {
    try {
      const updatedTicket = await updateTicketAPI(
        ticketId,
        updates
      );

      setTickets((previous) =>
        previous.map((ticket) =>
          ticket.id === ticketId ? updatedTicket : ticket
        )
      );

      return updatedTicket;
    } catch (err) {
      console.error("Error updating ticket:", err);
      throw err;
    }
  };

  // Add a reply to a ticket
  const addReply = async (ticketId, newMessage) => {
    const ticket = tickets.find(
      (item) => item.id === ticketId
    );

    if (!ticket) {
      throw new Error("Ticket not found");
    }

    const updatedMessages = [
      ...(ticket.messages || []),
      newMessage,
    ];

    return updateTicket(ticketId, {
      messages: updatedMessages,
    });
  };

  // Delete a ticket
  const removeTicket = async (ticketId) => {
    try {
      await deleteTicketAPI(ticketId);

      setTickets((previous) =>
        previous.filter((ticket) => ticket.id !== ticketId)
      );
    } catch (err) {
      console.error("Error deleting ticket:", err);
      throw err;
    }
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        loading,
        error,
        addTicket,
        updateTicket,
        addReply,
        removeTicket,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

// Custom hook
export const useTickets = () => {
  return useContext(TicketContext);
};
