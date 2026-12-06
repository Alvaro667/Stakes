/*
const loaded chunks = new map()
chunk manager (player.pos)
chunk.coords = null
player.pos -> chunk.coords //player to chunk
on chunk.coords change -> {
    chunks atuais[] = chunk.coords + 8 direções //for -raio até +raio
    for chunk atual
        if not in loaded chunks -> cria chunk (chunk.set() e chunk load())
    for chunk antigo not in chunks atuais[] -> remove chunk antigo
}


*/ 