from os import stat_result
from fastapi import FastAPI 
from pydantic import BaseModel
from supabase import create_client, Client 

app = FastAPI(title="MindCreate API")

url: str = "https://gwkdemqqjevvmfffqqdi.supabase.co"
key: str = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd3a2RlbXFxamV2dm1mZmZxcWRpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMzg2NjEsImV4cCI6MjA5NDcxNDY2MX0.AbdJPoWg_kSbC6nHQItsN7a9qJb4VQLE6vwYLJG8ap0"

supabase: Client = create_client(url, key)

class NovoProjeto(BaseModel):
    nome_projeto: str 
    tempo: str 
    descrição : str

@app.post("/criar-projeto")
def criar_projeto(projeto: NovoProjeto):
    dados_para_salvar = {
        "nome_projeto": projeto.nome_projeto,
        "tempo": projeto.tempo,
        "descrição": projeto.descrição
    }

    try:
        supabase.table('projeto').insert(dados_para_salvar).execute()
        return {"mensagem": "Projeto criado com sucesso!"}
    except Exception as e:
        return {"erro": str(e)}

@app.get("/")
def ler_raiz():
    return {"mensagem": "Olá, minha primeira API em Python está funcionado"}

@app.get("/status-banco")
def status_do_banco():
    return{"mensagem": "Conexão com o Supabase configurada e pronta para uso!"}
