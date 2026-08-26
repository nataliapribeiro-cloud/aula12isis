//jogo_servidor.js
const NOMEMAPA = process.env.NOME_DO_MAPA;
const MULTIPLICADORXP = process.env.MULTIPLICADOR_XP; 
const MODOJOGO = process.env.MODO_DE_JOGO;

console.log("\n=== SERVIDOR ONLINE===");
console.log(`mapa atual:${NOME_DO_MAPA}`);

if(MODO_DE_JOGO === "MANUTENÇÃO"){
    console.log("STATUS:Servidor fechado para reparos.erro 503.");
} else if(MODO_DE_JOGO === "EVENTO"){
    console.log (`STATUS: EVENTO ATIVO! Seu XP sera modificado para ${MULTIPLICADOR_XP * 2}`)
}else{
    console.log(`jogando normalmente.xp padrão:${MULTIPLICADOR_XP}`)
}