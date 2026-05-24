# Artely 🎨

> Plataforma para artesãos — compre, venda e aprenda em um só lugar.

**Integrantes:** João Vitor Avelino de Oliveira, João Vitor Pereira Cicilio, Julia Elena da Silva Rodriguez, Lira Cristina Rodrigues de Araújo e Pedro Jacobetti Vicentin Guimarães

---

## 📱 Sobre o Projeto

O **Artely** é um aplicativo mobile voltado para artesãos e crochetistas, criando um ambiente unificado que reúne:

- 🛍️ **Loja** — Compra e venda de produtos artesanais
- 📄 **Upload de PDFs** — Compartilhamento de tutoriais e padrões
- 👥 **Comunidade** — Espaço para interação entre artistas
- ⭐ **Assinatura Premium** — Descontos e acesso a conteúdos exclusivos

---

## 🗂️ Estrutura do Repositório

```
artely/
├── artely/          # Aplicativo mobile (React Native + Expo)
└── artely-backend/  # API REST (Python + FastAPI + Supabase)
```

---

## 🛠️ Tecnologias

| Camada    | Tecnologia                    |
|-----------|-------------------------------|
| Frontend  | React Native, Expo            |
| Backend   | Python, FastAPI               |
| Banco     | Supabase (PostgreSQL)         |
| Navegação | React Navigation              |

---

## 🚀 Como Executar

### Frontend (React Native)
```bash
cd artely
npm install
npm start
```

### Backend (Python/FastAPI)
```bash
cd artely-backend
python -m venv venv
.\venv\Scripts\Activate.ps1   # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## 📌 Endpoints da API

| Método | Rota             | Descrição                            |
|--------|------------------|--------------------------------------|
| GET    | `/`              | Boas-vindas / status da API          |
| GET    | `/status-banco`  | Confirma conexão com o Supabase      |
| POST   | `/criar-projeto` | Cria um novo projeto no banco        |
