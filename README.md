![image](https://github.com/radymillacristiano/ReChat/assets/88601069/30e19649-9630-498d-a90f-bf90e532e2d5)

Em um mundo onde os impactos das atividades humanas no meio ambiente são cada vez mais evidentes, é crucial que tomemos medidas práticas para mitigar esses efeitos. E o **ReChat** é o seu aliado nessa jornada! 

### 🚀 Funcionalidades

- Chat interativo que fornece informações e orientações personalizadas sobre o processo de descarte e reciclagem de lixo.
- Possibilidade de compartilhar conhecimentos, esclarecer dúvidas em tempo real e participar de desafios que fazem a diferença.
- Capacidade de influenciar positivamente sua comunidade, oferecendo dicas práticas para um estilo de vida mais sustentável.

### 💻 Tecnologias Utilizadas

- Google Gemini & AI Studio
- Python

### Publicar na Vercel

1. Importe este repositório na [Vercel](https://vercel.com/new) ou vincule-o ao projeto ReChat existente. Use a raiz do repositório.
2. Em **Settings → Environment Variables**, adicione `GEMINI_API_KEY` com uma chave do [Google AI Studio](https://ai.google.dev/gemini-api/docs/api-key). Selecione **Production** e também **Preview** se for testar um pull request.
3. Faça o deploy após salvar a variável. Abra a URL do projeto e envie uma pergunta pelo chat.

O modelo padrão é `gemini-3.1-flash-lite`. Para trocar de modelo, defina `GEMINI_MODEL` na Vercel e faça um novo deploy. A chave fica apenas no servidor. Em um deploy público, os visitantes compartilham a cota da chave.

A página usa `POST /api/chat` com JSON como `{"messages":[{"role":"user","text":"Como descartar pilhas?"}]}`. O retorno é `{"reply":"..."}`. Para incluir contexto, envie até quatro pares alternados de mensagens `user` e `model` antes da pergunta final.

### Testar no Google Colab

1. Abra o [notebook no Colab](https://colab.research.google.com/github/radymillacristiano/ReChat/blob/main/ImersaoIA_Alura_ReChat.ipynb).
2. No painel **Segredos**, adicione `GEMINI_API_KEY` e permita o acesso pelo notebook.
3. Execute as células em ordem. Para encerrar a conversa, digite `sair`.

Projeto desenvolvido durante a **Imersão IA** pela **Alura** e **Google**
