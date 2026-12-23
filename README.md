# Arena Tática
Jogo de tiro 3D multiplayer no navegador (Three.js + PeerJS).

## Jogar
Um jogador toca em "Criar sala" e passa o código aos outros, que digitam e tocam em "Entrar na sala". Quem criou precisa manter o jogo aberto.
PC: WASD anda, mouse mira e atira, Q mira, Espaço pula, C desliza, R recarrega, B abre o menu.
Celular: arraste na esquerda para andar, na direita para mirar, e use os botões.

## Publicar no GitHub Pages
1. Crie um repositório público e envie todos os arquivos (Add file > Upload files).
2. Settings > Pages > Deploy from a branch > main > / (root) > Save.
3. Abra o link que aparecer.

## Virar app
- Instalar direto: abra o link no celular e toque em "Instalar app" ou "Adicionar à tela inicial".
- Gerar APK: cole o link em https://www.pwabuilder.com e escolha Android.

## Testar no PC antes
python -m http.server  (depois abra http://localhost:8000)

## Limitações
Protótipo para jogar entre amigos: não há proteção contra trapaça, e algumas redes bloqueiam a conexão direta.
