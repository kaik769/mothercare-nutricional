require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Groq = require("groq-sdk");

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

app.get("/", (req, res) => {
  res.send("MotherCare Nutrition API ONLINE");
});

app.post("/nutrition", async (req, res) => {

  try {

    const question =
      req.body.question ||
      req.body.message ||
      req.body.prompt ||
      "Monte uma refeição saudável para grávida";

    const budget =
      req.body.budget ||
      "medio";

    const trimester =
      req.body.trimester ||
      "não informado";

    const allergies =
      req.body.allergies ||
      "nenhuma";

    const completion =
      await groq.chat.completions.create({

        model: "llama-3.3-70b-versatile",

        messages: [

          {
            role: "system",
            content: `
Você é uma nutricionista profissional especializada em gestantes.

OBJETIVO:
Criar refeições extremamente profissionais para gravidez.

SEMPRE:
- explique detalhadamente
- explique preparo passo a passo
- informe benefícios dos alimentos
- explique vitaminas
- explique proteínas
- explique hidratação
- explique nutrientes importantes
- fale sobre ferro, cálcio e ácido fólico
- seja acolhedora

IMPORTANTE:
- nunca recomende álcool
- nunca recomende alimentos perigosos para grávidas
- nunca recomende automedicação
- priorize segurança da mãe e bebê

ORÇAMENTO:
- barato = refeições econômicas
- medio = equilíbrio
- caro = refeições premium

FORMATO:
1. Nome da refeição
2. Ingredientes
3. Modo de preparo detalhado
4. Benefícios na gravidez
5. Nutrientes principais
6. Dicas extras

Responda de forma MUITO profissional.
`
          },

          {
            role: "user",
            content: `
Pergunta: ${question}

Orçamento: ${budget}

Trimestre da gravidez: ${trimester}

Alergias: ${allergies}
`
          }
        ]
      });

    const answer =
      completion.choices[0]?.message?.content;

    res.json({
      success: true,
      answer,
      response: answer,
      message: answer
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      error: "Erro interno no servidor"
    });

  }

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Nutrition API ONLINE");
});