
import React, { useEffect, useState } from "react";
import { AiConnect } from "@tensorpass/aiconnect";
import products from "../data/products";

const siteKey = process.env.REACT_APP_TENSORPASS_SITE_KEY;
const client = siteKey ? new AiConnect({ siteKey }) : null;

function AiShoppingAssistant() {
  const [connection, setConnection] = useState(
    client?.state || {
      status: "error",
      message: "TensorPass site key is missing.",
    }
  );

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!client) return;

    setConnection(client.state);

    const unsubscribe = client.subscribe((state) => {
      setConnection(state);
    });

    return () => {
      if (typeof unsubscribe === "function") unsubscribe();
    };
  }, []);

  const connect = async () => {
    if (!client) return;

    try {
      setError("");
      await client.connect();
    } catch (err) {
      console.error("AI Wallet connection error:", err);

      setError(
        err.message || "Unable to connect AI Wallet."
      );
    }
  };

  const signIn = async (account) => {
    if (!client) return;

    try {
      setError("");
      await client.signIn(account);
    } catch (err) {
      console.error("AI account sign-in error:", err);

      setError(
        err.message || "Unable to sign in."
      );
    }
  };

  const askAssistant = async (event) => {
    event.preventDefault();

    const text = question.trim();

    if (!text || !client || loading) return;

    setQuestion("");
    setLoading(true);
    setError("");

    const productCatalogue = products.map((product) => ({
      name: product.name,
      category: product.category,
      price: product.price,
      rating: product.rating,
      description: product.description,
    }));

    const systemMessage = `
      You are the friendly AI shopping assistant for Timilehin Commerce,
      a modern furniture, lighting and home accessories store.

      Help customers discover products, understand product details,
      compare items and find suitable products within their budgets.

      Only recommend products contained in this catalogue.
      Never invent prices, products, ratings or availability.

      If a customer asks about an item not in the catalogue,
      politely explain that you cannot currently find it.

      Be warm, helpful, concise and professional.

      PRODUCT CATALOGUE:
      ${JSON.stringify(productCatalogue)}
    `;

    const updatedMessages = [
      { role: "system", content: systemMessage },
      ...messages,
      { role: "user", content: text },
    ];

    setMessages((current) => [
      ...current,
      { role: "user", content: text },
      { role: "assistant", content: "" },
    ]);

    try {
      const readyState = await client.settledState();

      console.log("TensorPass status:", readyState.status);
      console.log(
        "AI session available:",
        Boolean(readyState.session)
      );

      if (readyState.status !== "connected") {
        throw new Error(
          readyState.message ||
          "AI account is not connected. Please reconnect."
        );
      }

      if (!readyState.session) {
        throw new Error(
          "AI session is unavailable. Please reconnect your AI account."
        );
      }

      const { message, model, finishReason } =
        await readyState.session.chat({
          messages: updatedMessages,

          onText: (delta) => {
            setMessages((current) => {
              const updated = [...current];
              const last = updated.length - 1;

              if (updated[last]?.role === "assistant") {
                updated[last] = {
                  ...updated[last],
                  content: updated[last].content + delta,
                };
              }

              return updated;
            });
          },
        });

      setMessages((current) => {
        const updated = [...current];
        const last = updated.length - 1;

        if (updated[last]?.role === "assistant") {
          updated[last] = {
            role: "assistant",
            content:
              message?.content || updated[last].content,
          };
        }

        return updated;
      });

      console.log("AI model:", model);
      console.log("Finish reason:", finishReason);

    } catch (err) {
      console.error("TensorPass chat error:", {
        message: err.message,
        status: err.status,
        code: err.code,
        details: err,
      });

      setError(
        err.message ||
        "Unable to get an AI response. Please try again."
      );

      setMessages((current) => {
        const updated = [...current];

        if (
          updated[updated.length - 1]?.role === "assistant" &&
          !updated[updated.length - 1].content
        ) {
          updated.pop();
        }

        return updated;
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-shopping-assistant">

      <div className="ai-assistant-header">
        <div>
          <span className="eyebrow">TIMILEHIN AI</span>

          <h3>Your personal shopping assistant</h3>

          <p>
            Discover pieces that make your space feel like yours.
          </p>
        </div>

        <span className="ai-status">
          {connection.status === "connected"
            ? "● Connected"
            : "○ Not connected"}
        </span>
      </div>

      <div className="ai-assistant-body">

        {connection.status === "checking" && (
          <p>Checking your AI connection...</p>
        )}

        {connection.status === "noWallet" && (
          <div className="ai-connect-options">
            <p>
              Connect an AI account to start shopping with us.
            </p>

            {client?.webAccounts.map((account) => (
              <button
                key={account}
                type="button"
                onClick={() => signIn(account)}
              >
                Sign in with{" "}
                {account === "tensorpass"
                  ? "TensorPass"
                  : "OpenRouter"}
              </button>
            ))}
          </div>
        )}

        {connection.status === "disconnected" && (
          <div className="ai-connect-options">
            <p>Connect your AI Wallet to continue.</p>

            <button
              type="button"
              onClick={connect}
            >
              Connect AI Wallet
            </button>
          </div>
        )}

        {(connection.status === "connecting" ||
          connection.status === "signingIn") && (
          <p>
            Please complete the connection in the window that opened.
          </p>
        )}

        {connection.status === "connected" && (
          <>
            <div className="ai-welcome">
              <p>
                Hello! Welcome to Timilehin Commerce.
                What are you looking for today?
              </p>
            </div>

            <div className="ai-messages">
              {messages.map((item, index) => (
                <div
                  key={index}
                  className={`ai-message ${item.role}`}
                >
                  {item.content}
                </div>
              ))}
            </div>

            <form
              className="ai-chat-form"
              onSubmit={askAssistant}
            >
              <input
                value={question}
                onChange={(event) =>
                  setQuestion(event.target.value)
                }
                placeholder="Ask about furniture, lighting or decor..."
                disabled={loading}
              />

              <button
                type="submit"
                disabled={loading || !question.trim()}
              >
                {loading ? "Thinking..." : "Send"}
              </button>
            </form>
          </>
        )}

        {connection.status === "error" && (
          <p>
            {connection.message ||
              "Unable to connect to TensorPass."}
          </p>
        )}

        {error && (
          <p className="ai-error">{error}</p>
        )}

      </div>
    </div>
  );
}

export default AiShoppingAssistant;
