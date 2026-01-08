const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Загрузка переменных окружения
dotenv.config();

// Импорт маршрутов
const authRoutes = require("./src/routes/auth");
const travelRoutes = require("./src/routes/travel");
const userRoutes = require("./src/routes/user");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Подключение к MongoDB
mongoose
  .connect(
    process.env.MONGODB_URI || "mongodb://localhost:27017/travel-diary",
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }
  )
  .then(() => console.log("✅ MongoDB подключена"))
  .catch((err) => console.error("❌ Ошибка подключения MongoDB:", err));

// Маршруты
app.use("/api/auth", authRoutes);
app.use("/api/travel", travelRoutes);
app.use("/api/users", userRoutes);

// Основной маршрут
app.get("/", (req, res) => {
  res.json({ message: "Добро пожаловать в API Дневника путешествий!" });
});

// Обработка ошибок 404
app.use((req, res, next) => {
  res.status(404).json({ error: "Маршрут не найден" });
});

// Глобальный обработчик ошибок
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Внутренняя ошибка сервера" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
});
