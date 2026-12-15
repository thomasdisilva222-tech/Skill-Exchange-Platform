
import { useEffect, useMemo, useState, FormEvent } from 'react';
import {
  MessageCircle,
  Search,
  Send,
  UserRound,
  RefreshCw,
} from 'lucide-react';

import { exchangeApi } from '../api';
import type { Exchange, Message as ChatMessage } from '../api/types';
import { useAuth } from '../context/AuthContext';

export default function Messages() {
  const { user } = useAuth();

  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  // Load actual exchange conversations
  async function loadExchanges() {
    try {
      setLoading(true);
      setError('');

      const data = await exchangeApi.list('all');

      setExchanges(data);

      setSelectedId((current) => {
        if (current && data.some((item) => item.id === current)) {
          return current;
        }

        return data.length > 0 ? data[0].id : null;
      });
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        'Unable to load your conversations.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadExchanges();
  }, []);

  // Load messages for the selected exchange
  useEffect(() => {
    if (selectedId === null) {
      setMessages([]);
      return;
    }

    let cancelled = false;

    async function loadMessages() {
      try {
        setMessagesLoading(true);
        setError('');
        setMessages([]);

        const data = await exchangeApi.messages(selectedId!);

        if (!cancelled) {
          setMessages(data);
        }
      } catch (err: any) {
        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Unable to load messages for this exchange.'
          );
        }
      } finally {
        if (!cancelled) {
          setMessagesLoading(false);
        }
      }
    }

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [selectedId]);

  const selectedExchange = exchanges.find(
    (exchange) => exchange.id === selectedId
  );

  // Find the other participant
  function getOtherPerson(exchange: Exchange) {
    if (user?.id === exchange.requester.id) {
      return exchange.provider;
    }

    return exchange.requester;
  }

  const filteredExchanges = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return exchanges;

    return exchanges.filter((exchange) => {
      const person = getOtherPerson(exchange);

      return (
        person.name.toLowerCase().includes(query) ||
        exchange.offeredSkill.name.toLowerCase().includes(query) ||
        exchange.requestedSkill.name.toLowerCase().includes(query)
      );
    });
  }, [exchanges, search, user?.id]);

  // Send a real message to the backend
  async function handleSend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const content = message.trim();

    if (!content || selectedId === null || sending) return;

    try {
      setSending(true);
      setError('');

      const sentMessage = await exchangeApi.sendMessage(
        selectedId,
        content
      );

      setMessages((previous) => [...previous, sentMessage]);
      setMessage('');
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
        'Message could not be sent. Please try again.'
      );
    } finally {
      setSending(false);
    }
  }

  function formatTime(date: string) {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return '';

    return parsed.toLocaleString([], {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  }

  return (
    <div className="messages-page">

      <div className="messages-heading">
        <div>
          <span className="messages-eyebrow">STAY CONNECTED</span>
          <h1>Messages</h1>
          <p>Continue conversations with your skill exchange partners.</p>
        </div>

        <MessageCircle size={30} />
      </div>

      {error && (
        <div className="messages-error" role="alert">
          {error}
        </div>
      )}

      <div className="messages-container">

        {/* CONVERSATION SIDEBAR */}

        <aside className="messages-sidebar">

          <div className="messages-search">
            <Search size={17} />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations..."
            />
          </div>

          {loading ? (
            <div className="messages-empty">
              <RefreshCw className="spin" size={24} />
              <p>Loading conversations...</p>
            </div>
          ) : filteredExchanges.length === 0 ? (
            <div className="messages-empty">
              <MessageCircle size={30} />
              <p>No conversations found.</p>
              <span>
                Your exchange conversations will appear here.
              </span>
            </div>
          ) : (
            filteredExchanges.map((exchange) => {
              const person = getOtherPerson(exchange);

              return (
                <button
                  key={exchange.id}
                  className={`conversation-item ${
                    selectedId === exchange.id ? 'selected' : ''
                  }`}
                  onClick={() => setSelectedId(exchange.id)}
                >
                  <div className="conversation-avatar">
                    {person.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="conversation-details">
                    <strong>{person.name}</strong>

                    <span>
                      {exchange.offeredSkill.name} ↔{' '}
                      {exchange.requestedSkill.name}
                    </span>

                    <small>{exchange.status}</small>
                  </div>
                </button>
              );
            })
          )}

        </aside>

        {/* CHAT WINDOW */}

        <section className="messages-chat">

          {!selectedExchange ? (
            <div className="messages-empty chat-empty">
              <MessageCircle size={45} />
              <h3>Select a conversation</h3>
              <p>
                Choose an exchange partner to view your messages.
              </p>
            </div>
          ) : (
            <>
              {/* CHAT HEADER */}

              <div className="messages-chat-header">

                <div className="conversation-avatar">
                  {getOtherPerson(selectedExchange).name
                    .charAt(0)
                    .toUpperCase()}
                </div>

                <div className="chat-person-details">
                  <strong>
                    {getOtherPerson(selectedExchange).name}
                  </strong>

                  <span>
                    {selectedExchange.offeredSkill.name} ↔{' '}
                    {selectedExchange.requestedSkill.name}
                  </span>
                </div>

                <span className="chat-status">
                  {selectedExchange.status}
                </span>

              </div>

              {/* MESSAGE HISTORY */}

              <div className="messages-content">

                {messagesLoading ? (
                  <div className="messages-empty">
                    <RefreshCw className="spin" size={24} />
                    <p>Loading messages...</p>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="messages-empty">
                    <MessageCircle size={35} />
                    <h3>Start a conversation!</h3>
                    <p>
                      Send your first message to your exchange partner.
                    </p>
                  </div>
                ) : (
                  messages.map((chat) => {
                    const isMine = chat.senderId === user?.id;

                    return (
                      <div
                        key={chat.id}
                        className={`message-row ${
                          isMine ? 'my-message' : 'their-message'
                        }`}
                      >
                        <div className="message-bubble">
                          {!isMine && (
                            <strong>{chat.senderName}</strong>
                          )}

                          <p>{chat.content}</p>

                          <small>{formatTime(chat.sentAt)}</small>
                        </div>
                      </div>
                    );
                  })
                )}

              </div>

              {/* MESSAGE INPUT */}

              <form
                className="message-compose"
                onSubmit={handleSend}
              >
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  disabled={sending}
                  maxLength={2000}
                />

                <button
                  type="submit"
                  disabled={!message.trim() || sending}
                  aria-label="Send message"
                >
                  {sending ? (
                    <RefreshCw size={18} />
                  ) : (
                    <Send size={18} />
                  )}
                </button>
              </form>

            </>
          )}

        </section>

      </div>
    </div>
  );
}
