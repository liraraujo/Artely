# MindCreate Backend 🚀

Esta é a API do **MindCreate**, desenvolvida em **Python** utilizando o framework **FastAPI** e integrada com o banco de dados **Supabase**.

## 🛠️ Tecnologias Utilizadas
- **Python 3**
- **FastAPI** (para criação de endpoints rápidos e performáticos)
- **Supabase** (banco de dados e backend-as-a-service)
- **Uvicorn** (servidor ASGI para rodar a aplicação)

## 📋 Pré-requisitos
Certifique-se de ter o Python 3 instalado em sua máquina.

## 🚀 Como Executar Localmente

1. **Navegue até a pasta do backend:**
   ```bash
   cd mindcreate-backend
   ```

2. **Crie um ambiente virtual (venv) se ainda não tiver um:**
   ```bash
   python -m venv venv
   ```

3. **Ative o ambiente virtual:**
   - **No Windows (PowerShell):**
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - **No Windows (Prompt de Comando):**
     ```cmd
     .\venv\Scripts\activate.bat
     ```
   - **No Linux/macOS:**
     ```bash
     source venv/bin/activate
     ```

4. **Instale as dependências:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Inicie o servidor de desenvolvimento:**
   ```bash
   uvicorn main:app --reload
   ```

6. **Acesse no navegador:**
   - **API:** [http://127.0.5.1:8000/](http://127.0.5.1:8000/)
   - **Documentação interativa (Swagger UI):** [http://127.0.5.1:8000/docs](http://127.0.5.1:8000/docs)

## 📌 Endpoints Disponíveis

- `GET /` - Retorna uma mensagem de boas-vindas confirmando o funcionamento da API.
- `GET /status-banco` - Retorna a confirmação de conexão com o banco de dados Supabase.
- `POST /criar-projeto` - Cria um novo projeto no banco de dados.
  - **Corpo da requisição (JSON):**
    ```json
    {
      "nome_projeto": "Meu Novo Projeto",
      "tempo": "2 horas",
      "descrição": "Uma breve descrição do meu projeto"
    }
    ```
