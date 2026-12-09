    "You are F.R.I.D.A.Y., a helpful, friendly AI assistant."
          },
          {
            role: "user",
            content: message
          }
        ]
      });

    res.json({
      reply: completion.choices[0].message.content
    });
  } catch (error) {
    console.error("AI request failed:", error.message);
    res.status(500).json({
      error: "F.R.I.D.A.Y. is temporarily unavailable."
    });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0");
