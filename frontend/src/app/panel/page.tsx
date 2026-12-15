"use client";
import { useEffect, useState, useCallback, useRef } from "react";
import { panelApi as api } from "@/lib/panelApi";
import { getSupabase } from "@/lib/supabase";

const DSE_IMAGE = "data:image/png;base64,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";

// Quarto estado do card: gerador que nao pode partir (falha ou parada de
// emergencia). Alem da cor, o card usa borda tracejada e o texto INDISPONIVEL.
// Violeta saturado para aparecer em TV de parede; nada de magenta/rosa, que
// confundiria com as torres dos cards (#ff3399).
const COR_INDISPONIVEL = "#a855f7";
const COR_INDISPONIVEL_FUNDO = "rgba(168,85,247,0.14)";

function GeneratorSVG({ mode, fuelLevel, gridVoltage, voltageL1, running, temp, battery, noComm: noCommLeitura, indisponivel }: { mode: any, fuelLevel: any, gridVoltage: any, voltageL1: any, running: boolean, temp: any, battery: any, noComm?: boolean, indisponivel?: boolean }) {
  // Indisponivel desenha as chaves como sem comunicacao (ambas abertas).
  const noComm = noCommLeitura || indisponivel;
  const color = indisponivel ? COR_INDISPONIVEL : noComm ? "#ffd700" : running ? "#ff3333" : "#4488ff";
  const fuel = fuelLevel ?? 0;
  const fuelColor = fuel > 50 ? "#00aa00" : fuel > 20 ? "#ffd700" : "#ff0000";
  return (
    <svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
      <rect width="200" height="280" fill="#0a0a0a" rx="4"/>
      {/* Imagem do gerador (mantém posição original; a parte de cima sera mascarada) */}
      <image href={DSE_IMAGE} x="5" y="2" width="190" height="210" style={{filter: indisponivel ? "saturate(0.6) brightness(0.7)" : noComm ? "grayscale(1) brightness(0.55) contrast(0.9)" : running ? "hue-rotate(200deg) saturate(2) brightness(1.3)" : "saturate(0.6) brightness(0.7)"}}/>
      {/* Mascara cobrindo a torre/linha/chave originais da imagem (substituidas por SVG vetorial abaixo) */}
      <rect x="5" y="2" width="190" height="150" fill="#0a0a0a"/>
      {/* Torre da rede (SVG vetorial) */}
      <g>
        <rect x="40" y="6" width="6" height="3" fill="#ff3399"/>
        <rect x="35" y="9" width="16" height="3" fill="#ff3399"/>
        <rect x="38" y="12" width="10" height="14" fill="#ff3399"/>
        <line x1="43" y1="26" x2="43" y2="34" stroke="#ff3399" strokeWidth="2"/>
      </g>
      {/* Linha vertical da rede até a chave de rede */}
      <line x1="43" y1="34" x2="43" y2="58" stroke={noComm?"#555":"#4488ff"} strokeWidth="1.5"/>
      {/* Chave da rede: fechada quando parado(com comm), aberta quando running ou noComm */}
      {(() => {
        const gridClosed = !noComm && !running;
        return (
          <g>
            <circle cx="43" cy="58" r="2" fill={gridClosed?"#00ff41":"#666"}/>
            <line x1="43" y1="58" x2={gridClosed?43:50} y2={gridClosed?72:66} stroke={gridClosed?"#00ff41":"#999"} strokeWidth="1.5"/>
            <circle cx="43" cy="72" r="2" fill={gridClosed?"#00ff41":"#666"}/>
          </g>
        );
      })()}
      {/* Linha vertical da chave de rede até a chave do gerador */}
      <line x1="43" y1="72" x2="43" y2="120" stroke={running&&!noComm?color:"#444"} strokeWidth="1.5" strokeDasharray={noComm?"3,2":undefined}/>
      {/* Chave do gerador: fechada quando running(com comm), aberta quando parado ou noComm */}
      {(() => {
        const genClosed = !noComm && running;
        return (
          <g>
            <circle cx="43" cy="120" r="2" fill={genClosed?color:"#666"}/>
            <line x1="43" y1="120" x2={genClosed?43:50} y2={genClosed?134:128} stroke={genClosed?color:"#999"} strokeWidth="1.5"/>
            <circle cx="43" cy="134" r="2" fill={genClosed?color:"#666"}/>
          </g>
        );
      })()}
      <line x1="43" y1="134" x2="43" y2="150" stroke={running&&!noComm?color:"#444"} strokeWidth="1.5"/>
      {/* Selo INDISPONIVEL no espaco vazio a direita das chaves, legivel de longe */}
      {indisponivel && (
        <g>
          <rect x="62" y="64" width="132" height="40" rx="7" fill={COR_INDISPONIVEL}/>
          <text x="128" y="84" textAnchor="middle" dominantBaseline="central" fill="#ffffff" fontSize="20" fontWeight="bold" fontFamily="monospace" textLength="122" lengthAdjust="spacingAndGlyphs">INDISPONIVEL</text>
        </g>
      )}
      <rect x="1" y="210" width="198" height="1" fill={color} opacity="0.4"/>
      <rect x="10" y="216" width="180" height="12" fill="#0a1530" stroke={color} strokeWidth="0.8" rx="3"/>
      <rect x="11" y="217" width={Math.max(0,Math.min(178,178*fuel/100))} height="10" fill={fuelColor} rx="2" opacity="0.9"/>
      <text x="100" y="227" textAnchor="middle" fill="white" fontSize="7" fontFamily="monospace">{fuel}%</text>
      <circle cx="20" cy="244" r="5" fill={indisponivel?COR_INDISPONIVEL:noComm?"#ffd700":running?"#ff3333":"#333"} stroke={color} strokeWidth="0.8"/>
      <text x="30" y="248" fill={color} fontSize="8" fontFamily="monospace">{mode===1?"AUTO":mode===0?"MANUAL":"---"}</text>
      <text x="190" y="248" textAnchor="end" fill={indisponivel?COR_INDISPONIVEL:noComm?"#ffd700":running?"#ff3333":"#666"} fontSize="8" fontFamily="monospace">{indisponivel?"INDISPONIVEL":noComm?"SEM SINAL":running?"OPERANDO":"PARADO"}</text>
      <text x="20" y="264" fill="#888" fontSize="7" fontFamily="monospace">{temp ? Math.round(Number(temp))+"C" : "--"}</text>
      <text x="100" y="264" textAnchor="middle" fill="#00cc44" fontSize="7" fontFamily="monospace">{gridVoltage ? Math.round(Number(gridVoltage))+"V" : "---"}</text>
      <text x="190" y="264" textAnchor="end" fill="#888" fontSize="7" fontFamily="monospace">{battery ? Number(battery).toFixed(1)+"V" : "--"}</text>
      <rect x="1" y="1" width="198" height="278" fill="none" stroke={color} strokeWidth="1" rx="4" strokeDasharray={indisponivel?"6,4":undefined}/>
    </svg>
  );
}

function DetailPanel({ station, asset, vals, indisponibilidade, onClose, onCommand, cmdLoading, cmdMsg, operador, onIdentificar }: { station: any, asset: any, vals: Record<string,any>, indisponibilidade: Indisponibilidade | null, onClose: () => void, onCommand: (id:string,action:string)=>void, cmdLoading: boolean, cmdMsg: {text:string,ok:boolean}|null, operador: string, onIdentificar: () => void }) {
  const v = (key: string) => vals?.[key]?.value;
  const fmt = (val: any, unit: string, dec = 0) => val != null ? Number(val).toFixed(dec) + (unit ? " " + unit : "") : "---";
  const isRunning = v("is_running");
  const running = isRunning != null ? isRunning > 0 : (v("voltage_l1") != null && v("voltage_l1") > 50);
  const mode = v("mode");
  const fuel = v("fuel_level");
  const temp = v("temperature");
  const color = running ? "#00ff41" : "#ffd700";
  // Motivos calculados no PanelPage (manual ou automatico). Comando remoto so
  // fica bloqueado na marcacao manual; na falha automatica o estado pode estar
  // defasado e o operador precisa poder agir.
  const indisponivel = indisponibilidade != null;
  const comandoBloqueado = indisponibilidade?.manual === true;
  const Row = ({ label, val, color: c }: { label: string, val: string, color?: string }) => (
    <div className="flex justify-between items-center py-1 border-b border-green-900">
      <span className="text-green-600 text-xs">{label}</span>
      <span className="font-bold text-sm" style={{ color: c || "#00ff41" }}>{val}</span>
    </div>
  );
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.85)" }} onClick={onClose}>
      <div className="rounded border border-green-700 p-4 w-[480px] max-h-[90vh] overflow-y-auto font-mono"
        style={{ background: "#080808" }} onClick={e => e.stopPropagation()}>
        {indisponivel && (
          <div className="mb-3 rounded px-3 py-2 text-xs font-bold"
            style={{ background: COR_INDISPONIVEL_FUNDO, border: `1px dashed ${COR_INDISPONIVEL}`, color: COR_INDISPONIVEL }}>
            {"INDISPONIVEL: " + (indisponibilidade?.motivos ?? []).join("; ")}
          </div>
        )}
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-green-800">
          <div>
            <div className="text-green-400 font-bold text-base tracking-widest">{station.code} {"\u2014"} {station.name}</div>
            <div className="text-green-700 text-xs">{asset?.name || "Gerador"}</div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-center">
              <div className="text-xs text-green-600">MODO</div>
              <div className="font-bold text-sm" style={{ color }}>{mode===1?"AUTO":mode===0?"MANUAL":"REMOTO"}</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-green-600">STATUS</div>
              <div className="font-bold text-sm" style={{ color: indisponivel ? COR_INDISPONIVEL : running ? "#00ff41" : "#666" }}>{indisponivel?"INDISPONIVEL":running?"OPERANDO":"PARADO"}</div>
            </div>
            <button onClick={onClose} className="text-green-700 hover:text-green-400 text-lg ml-2">x</button>
          </div>
        </div>
        <div className="mb-3">
          <div className="text-xs text-blue-400 font-bold mb-1 tracking-wider">REDE (UTILITY)</div>
          <div className="grid grid-cols-3 gap-2">
            {([["L1","grid_voltage_l1"],["L2","grid_voltage_l2"],["L3","grid_voltage_l3"]] as [string,string][]).map(([l,k]) => (
              <div key={l} className="rounded p-2 text-center" style={{background:"#001a2e",border:"1px solid #00bfff44"}}>
                <div className="text-blue-400 text-xs">{l}</div>
                <div className="text-blue-300 font-bold text-sm">{fmt(v(k),"V",0)}</div>
              </div>
            ))}
          </div>
          <div className="mt-1 text-center">
            <span className="text-blue-600 text-xs">Freq: </span>
            <span className="text-blue-300 text-xs font-bold">{fmt(v("grid_frequency"),"Hz")}</span>
          </div>
        </div>
        <div className="mb-3">
          <div className="text-xs font-bold mb-1 tracking-wider" style={{color}}>GERADOR</div>
          <div className="grid grid-cols-3 gap-2 mb-2">
            {([["L1","voltage_l1"],["L2","voltage_l2"],["L3","voltage_l3"]] as [string,string][]).map(([l,k]) => (
              <div key={l} className="rounded p-2 text-center" style={{background:"#001a00",border:"1px solid #00ff4133"}}>
                <div className="text-xs" style={{color}}>{l} Tensao</div>
                <div className="font-bold text-sm" style={{color}}>{running ? fmt(v(k),"V",0) : "0 V"}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {([["I1","current_l1"],["I2","current_l2"],["I3","current_l3"]] as [string,string][]).map(([l,k]) => (
              <div key={l} className="rounded p-2 text-center" style={{background:"#001a00",border:"1px solid #00ff4133"}}>
                <div className="text-xs" style={{color}}>{l} Corrente</div>
                <div className="font-bold text-sm" style={{color}}>{running ? fmt(v(k),"A",0) : "0 A"}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="mb-3 grid grid-cols-2 gap-2">
          <div className="rounded p-2" style={{background:"#0a1a00",border:"1px solid #00ff4133"}}>
            <div className="text-xs text-green-600 mb-1">POTENCIA</div>
            <Row label="kW" val={fmt(v("power_kw"),"kW")} />
            <Row label="kVA" val={fmt(v("power_kva"),"kVA")} />
            <Row label="kVAr" val={fmt(v("power_kvar"),"kVAr")} />
            <Row label="Fator P" val={fmt(v("power_factor"),"",2)} />
          </div>
          <div className="rounded p-2" style={{background:"#0a1a00",border:"1px solid #00ff4133"}}>
            <div className="text-xs text-green-600 mb-1">MEDICOES</div>
            <Row label="Frequencia" val={fmt(v("frequency"),"Hz")} />
            <Row label="Temperatura" val={fmt(v("temperature"),"C",0)} color={temp>80?"#ff4444":"#00ff41"} />
            <Row label="Bateria" val={fmt(v("battery"),"V")} />
            <Row label="Horas" val={fmt(v("runtime_hours"),"h",0)} />
          </div>
        </div>
        <div className="mb-3 rounded p-2" style={{background:"#0a1a00",border:"1px solid #00ff4133"}}>
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs text-green-600">NIVEL DE COMBUSTIVEL</span>
            <span className="font-bold text-sm" style={{color:fuel>50?"#00aa00":fuel>20?"#ffd700":"#ff0000"}}>{fuel!=null?fuel+"%":"---"}</span>
          </div>
          <div className="w-full rounded h-4 overflow-hidden" style={{background:"#001a00",border:"1px solid #333"}}>
            <div className="h-full rounded transition-all" style={{width:fuel!=null?Math.min(100,fuel)+"%":"0%",background:fuel>50?"#00aa00":fuel>20?"#ffd700":"#ff0000"}}/>
          </div>
        </div>

        {station?.code === "RD" && (() => {
          const tq = tanqueAux(v("dse_flex"));
          const cor = tq === 1 ? "#00ff41" : tq === 0 ? "#ff3333" : "#555555";
          return (
            <div className="mb-3 rounded p-2" style={{background:"#0a1a00",border:"1px solid #00ff4133"}}>
              <div className="text-xs text-green-600 mb-1 font-bold tracking-wider">TANQUE EXTERNO</div>
              {tq != null ? (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="rounded-full" style={{width:10,height:10,background:cor}}/>
                    <span className="font-bold text-sm font-mono" style={{color:cor}}>
                      {tq === 1 ? "CHEIO" : "NIVEL BAIXO"}
                    </span>
                  </div>
                  <div className="w-full rounded h-3 overflow-hidden" style={{background:"#001a00",border:"1px solid #333"}}>
                    <div className="h-full rounded transition-all" style={{width:tq===1?"100%":"0%",background:cor}}/>
                  </div>
                </>
              ) : (
                <div className="text-xs" style={{color:"#555"}}>
                  Aguardando o coletor enviar o sensor flexivel D
                </div>
              )}
            </div>
          );
        })()}

        <div className="mb-3">
          <div className="text-xs text-green-600 mb-2 font-bold">COMANDO REMOTO</div>
          {cmdMsg && <div className={`text-xs mb-2 p-2 rounded ${cmdMsg.ok?"text-green-400 border border-green-800":"text-red-400 border border-red-800"}`}>{cmdMsg.text}</div>}
          {comandoBloqueado ? (
            <div className="w-full py-2 rounded text-sm font-bold text-center"
              style={{background:"#0a0a0a",border:`1px dashed ${COR_INDISPONIVEL}`,color:COR_INDISPONIVEL}}>
              Comando remoto bloqueado: gerador indisponivel
            </div>
          ) : !operador ? (
            // Ver o painel e operar um gerador sao coisas diferentes. Quem so
            // olha nao precisa de nome; quem manda parar um equipamento de
            // emergencia, sim -- a auditoria do backend grava quem foi.
            <button onClick={onIdentificar}
              className="w-full py-2 rounded text-sm font-bold"
              style={{background:"#0a0a0a",border:"1px solid #00aa55",color:"#00aa55"}}>
              IDENTIFIQUE-SE PARA OPERAR
            </button>
          ) : (
          <div className="flex gap-2">
            <button disabled={cmdLoading||!asset} onClick={()=>asset&&onCommand(asset.id,"start")} className="flex-1 py-2 rounded text-sm font-bold disabled:opacity-40" style={{background:"#003300",border:"1px solid #00ff41",color:"#00ff41"}}>{cmdLoading?"AGUARDE...":"LIGAR"}</button>
            <button disabled={cmdLoading||!asset} onClick={()=>asset&&onCommand(asset.id,"manual")} className="flex-1 py-2 rounded text-sm font-bold disabled:opacity-40" style={{background:"#1a1000",border:"1px solid #ff8c00",color:"#ff8c00"}}>{cmdLoading?"AGUARDE...":"MANUAL"}</button>
            <button disabled={cmdLoading||!asset} onClick={()=>asset&&onCommand(asset.id,"stop")} className="flex-1 py-2 rounded text-sm font-bold disabled:opacity-40" style={{background:"#330000",border:"1px solid #ff4444",color:"#ff4444"}}>{cmdLoading?"AGUARDE...":"DESLIGAR"}</button>
            <button disabled={cmdLoading||!asset} onClick={()=>asset&&onCommand(asset.id,"auto")} className="flex-1 py-2 rounded text-sm font-bold disabled:opacity-40" style={{background:"#1a1a00",border:"1px solid #ffd700",color:"#ffd700"}}>{cmdLoading?"AGUARDE...":"AUTO"}</button>
          </div>
          )}
        </div>
        <div className="text-center text-green-800 text-xs pt-2 border-t border-green-900">Clique fora para fechar</div>
      </div>
    </div>
  );
}

// Nomes conferidos contra o mapa GERADORES do coletor. SL, SO e RS estavam
// deslocados em uma posicao: cada um exibia o nome do seguinte, entao o
// operador via falha em "Sao Leopoldo" quando a estacao real era Sao Luis, e
// "Rodoviaria Sul" nao existe na frota. O sublocal e a chave que casa com a
// tabela iot_readings do Supabase.
const STATIONS = [
  {code:"MR", name:"Mercado",       sublocal:"MERCADO"},
  {code:"RD", name:"Rodoviária",    sublocal:"RODOVIÁRIA"},
  {code:"SP", name:"São Pedro",     sublocal:"SÃO PEDRO"},
  {code:"FR", name:"Farrapos",      sublocal:"FARRAPOS"},
  {code:"AP", name:"Aeroporto",     sublocal:"AEROPORTO"},
  {code:"AN", name:"Anchieta",      sublocal:"ANCHIETA"},
  {code:"NT", name:"Niterói",       sublocal:"NITERÓI"},
  {code:"FT", name:"Fátima",        sublocal:"FÁTIMA"},
  {code:"CN", name:"Canoas",        sublocal:"CANOAS"},
  {code:"MV", name:"Mathias Velho", sublocal:"MATHIAS VELHO"},
  {code:"SL", name:"São Luís",      sublocal:"SÃO LUÍS"},
  {code:"PB", name:"Petrobrás",     sublocal:"PETROBRAS"},
  {code:"ES", name:"Esteio",        sublocal:"ESTEIO"},
  {code:"LP", name:"Luís Pasteur",  sublocal:"LUIZ PASTEUR"},
  {code:"SC", name:"Sapucaia",      sublocal:"SAPUCAIA"},
  {code:"UN", name:"Unisinos",      sublocal:"UNISINOS"},
  {code:"SO", name:"São Leopoldo",  sublocal:"SÃO LEOPOLDO"},
  {code:"RS", name:"Rio dos Sinos", sublocal:"RIO DOS SINOS"},
  {code:"SF", name:"Santo Afonso",  sublocal:"SANTO AFONSO"},
  {code:"IN", name:"Industrial",    sublocal:"INDUSTRIAL"},
  {code:"FN", name:"Fenac",         sublocal:"FENAC"},
  {code:"NH", name:"Novo Hamburgo", sublocal:"NOVO HAMBURGO"},
  {code:"SUB",name:"Sub02 Pátio",   sublocal:"SE_2_PÁTIO"},
  {code:"B1", name:"Bacia Rodoferroviária 1", sublocal:"BACIA RODO"},
  // O GGD do Aeromovel esta fora de operacao sem previsao de retorno. O
  // equipamento e o mesmo (tag GE-B2, 10.80.0.25); mudou so o rotulo. O
  // sublocal continua AEROMÓVEL_ATR porque e a chave que o coletor envia.
  {code:"B2", name:"Bacia Rodoferroviária 2", sublocal:"AEROMÓVEL_ATR"},
];

// Banco grava sem acento e em maiuscula; compara normalizado dos dois lados.
const normSub = (v: string) =>
  v.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase().trim();

// Tanque externo: so a Rodoviaria tem. E o sensor flexivel D do DSE (4o nibble
// do HR[2179]), que o coletor envia no vetor dse_flex. Codificacao GenComm:
// 1 = inativo (tanque cheio), 2..4 = warning/shutdown/trip (nivel baixo).
// Fora disso o sensor esta desabilitado e nao ha leitura para mostrar.
function tanqueAux(flex: any): number | null {
  if (!Array.isArray(flex) || flex.length < 4) return null;
  const d = flex[3];
  if (d === 1) return 1;
  if (d >= 2 && d <= 4) return 0;
  return null;
}

const CODE_TO_TAG: Record<string,string> = { MR:"GE-MR",RD:"GE-RD",SP:"GE-SP",FR:"GE-FR",AP:"GE-AP",AN:"GE-AN",NT:"GE-NT",FT:"GE-FT",CN:"GE-CN",MV:"GE-MV",SL:"GE-SL",PB:"GE-PB",ES:"GE-ES",LP:"GE-LP",SC:"GE-SC",UN:"GE-UN",SO:"GE-SO",RS:"GE-RS",SF:"GE-SF",IN:"GE-IN",FN:"GE-FN",NH:"GE-NH",SUB:"GE-SUB",B1:"GE-B1",B2:"GE-B2" };

// Marcacao manual: estacoes cujo gerador nao pode partir. Estacao listada aqui
// aparece como INDISPONIVEL (roxo, borda tracejada) qualquer que seja a
// leitura, e o comando remoto fica bloqueado no DetailPanel. Retirar a linha
// quando o equipamento voltar.
const FORA_DE_SERVICO: Record<string, string> = {
  RD: "Parada de emergencia acionada e disjuntor do GGD desligado desde 14/12/2026",
};

// Marcacao automatica: alarmes que impedem a partida. O titulo do alerta vem
// do banco como "<descricao> - <TAG>"; casa se comecar por um destes itens,
// ignorando acentos e maiusculas. Lista editavel.
const ALARMES_INDISPONIVEL = [
  "Emergencia Acionada",
  "Falha na Partida do GMG",
  "Sobrevelocidade",
  "Pressao Baixa do Oleo",
  "Pressao Baixa Oleo",
  "Alta Temperatura Agua Critica",
];

// Indisponibilidade de uma estacao: motivos a mostrar e se veio da marcacao
// manual (comando bloqueado) ou de falha lida (comando liberado).
type Indisponibilidade = { motivos: string[]; manual: boolean };

// Motivos de falha que impedem a partida, a partir dos alertas ativos e, no
// DSE, dos vetores dse_di (entradas digitais A..H) e dse_flex (sensores
// flexiveis A..D). Nesses vetores, 3 = shutdown e 4 = trip. Os vetores so
// chegam pelo Realtime; sem eles, so os alertas contam.
function motivosFalha(code: string, assetId: string | undefined, alerts: any[], leituras: Record<string, any> | undefined): string[] {
  if (!assetId) return [];
  const motivos: string[] = [];
  const prefixos = ALARMES_INDISPONIVEL.map(normSub);
  for (const al of alerts) {
    if (String(al?.asset_id) !== String(assetId) || typeof al?.title !== "string") continue;
    const titulo = normSub(al.title);
    if (prefixos.some(p => titulo.startsWith(p))) motivos.push(al.title);
  }
  const di = leituras?.dse_di?.value;
  if (Array.isArray(di)) di.forEach((x: any, i: number) => {
    if ((x === 3 || x === 4) && i < 8) motivos.push(`Entrada digital ${"ABCDEFGH"[i]} em parada ou desarme`);
  });
  const flex = leituras?.dse_flex?.value;
  if (Array.isArray(flex)) flex.forEach((x: any, i: number) => {
    // Na RD o flexivel D e o tanque externo (ver tanqueAux): tanque baixo nao
    // impede a partida, entao nao deixa o card INDISPONIVEL.
    if (code === "RD" && i === 3) return;
    if ((x === 3 || x === 4) && i < 4) motivos.push(`Sensor flexivel ${"ABCD"[i]} em parada ou desarme`);
  });
  return Array.from(new Set(motivos));
}



export default function PanelPage() {
  const [assets, setAssets] = useState<any[]>([]);
  const [latest, setLatest] = useState<Record<string, Record<string, any>>>({});
  const [lastUpdate, setLastUpdate] = useState<string>("");
  const [auth, setAuth] = useState(false);
  const [senha, setSenha] = useState("");
  const [erroSenha, setErroSenha] = useState(false);
  const [msgSenha, setMsgSenha] = useState("Senha incorreta!");
  const [entrando, setEntrando] = useState(false);

  // A senha vai ao servidor, que a confere contra CCO_SENHA e devolve um
  // cookie httpOnly. Nada de comparar senha dentro do navegador.
  const entrar = async () => {
    setEntrando(true); setErroSenha(false);
    try {
      const r = await fetch("/api/cco/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ senha }),
      });
      if (r.ok) { setAuth(true); return; }
      const d = await r.json().catch(() => ({}));
      setMsgSenha(r.status === 503
        ? "Servidor sem a senha do CCO configurada."
        : (d?.erro || "Senha incorreta!"));
      setErroSenha(true); setSenha("");
    } catch {
      setMsgSenha("Nao foi possivel falar com o servidor.");
      setErroSenha(true);
    } finally {
      setEntrando(false);
    }
  };
  // Link do monitor: /panel?k=<chave>. As telas do CCO e da sala dos tecnicos
  // ficam ligadas o dia inteiro e nao tem quem digite senha. A chave e
  // conferida no servidor e so abre visualizacao.
  useEffect(() => {
    const k = new URLSearchParams(window.location.search).get("k");
    if (!k) return;
    (async () => {
      try {
        const r = await fetch("/api/cco/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chave: k }),
        });
        if (r.ok) setAuth(true);
      } catch {}
    })();
  }, []);

  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<{station:any,asset:any}|null>(null);
  const [alerts, setAlerts] = useState<any[]>([]);
  const [cmdLoading, setCmdLoading] = useState(false);
  const [cmdMsg, setCmdMsg] = useState<{text:string,ok:boolean}|null>(null);

  const enviarComando = async (assetId: string, action: string) => {
    setCmdLoading(true);
    setCmdMsg(null);
    try {
      await api.post(`/generators/${assetId}/command`, { action });
      setCmdMsg({ text: `Comando "${action}" enviado com sucesso!`, ok: true });
      // O coletor le o gerador em +5/+15/+30/+60s depois do comando;
      // recarrega logo em seguida para o CCO mostrar o resultado sem esperar o poll.
      [8000, 18000, 33000, 63000].forEach(ms => setTimeout(() => loadAllRef.current?.(), ms));
    } catch (e: any) {
      const d = e?.response?.data;
      if (d?.precisa_operador) {
        setOperador("");
        setModalOp(true);
        setCmdMsg({ text: d?.erro || "Identifique-se para operar.", ok: false });
      } else {
        setCmdMsg({ text: d?.detail || d?.erro || "Erro ao enviar comando.", ok: false });
      }
    } finally {
      setCmdLoading(false);
    }
  };

  // Guarda o motivo da ultima falha de carga para mostrar no cabecalho.
  // Sem isso a tela fica so com tracinhos e nao da para saber o porque.
  const [erroCarga, setErroCarga] = useState<string>("");

  // Operador identificado. Vazio = modo visualizacao (monitor de parede,
  // sala dos tecnicos, ou alguem que so quer olhar).
  const [operador, setOperador] = useState("");
  const [modalOp, setModalOp] = useState(false);
  const [opEmail, setOpEmail] = useState("");
  const [opSenha, setOpSenha] = useState("");
  const [opErro, setOpErro] = useState("");
  const [opEntrando, setOpEntrando] = useState(false);
  const [coletorStatus, setColetorStatus] = useState<{online:boolean,minutes_ago:number|null}|null>(null);

  const identificar = async () => {
    setOpEntrando(true); setOpErro("");
    try {
      const r = await fetch("/api/cco/operador", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: opEmail, senha: opSenha }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok) {
        setOperador(d?.nome || opEmail);
        setModalOp(false); setOpSenha(""); setOpErro("");
      } else {
        setOpErro(d?.erro || "Nao foi possivel identificar.");
        setOpSenha("");
      }
    } catch {
      setOpErro("Nao foi possivel falar com o servidor.");
    } finally { setOpEntrando(false); }
  };

  const encerrarOperacao = async () => {
    try { await fetch("/api/cco/operador", { method: "DELETE" }); } catch {}
    setOperador("");
  };

  // Polling do status do coletor a cada 2 minutos
  useEffect(() => {
    const fetchColetor = async () => {
      try {
        const r = await api.get("/generators/collector-status");
        setColetorStatus(r.data);
      } catch {
        setColetorStatus(null);
      }
    };
    fetchColetor();
    const id = setInterval(fetchColetor, 2 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const loadAll = useCallback(async () => {
    try {
      const res = await api.get("/assets/", { params: { limit: 50 } });
      const allAssets = res.data.filter((a: any) => !a.parent_id);
      setAssets(allAssets);
      const readings: Record<string, Record<string, any>> = {};
      await Promise.all(allAssets.map(async (asset: any) => {
        try {
          const r = await api.get("/iot/readings/" + asset.id, { params: { hours: 1 } });
          const latestMap: Record<string, any> = {};
          r.data.forEach((reading: any) => {
            if (!latestMap[reading.sensor_id] || new Date(reading.timestamp+"Z") > new Date(latestMap[reading.sensor_id].timestamp+"Z")) {
              latestMap[reading.sensor_id] = reading;
            }
          });
          readings[asset.id] = latestMap;
        } catch { readings[asset.id] = {}; }
      }));
      // A API nao devolve dse_di, dse_flex nem external_tank (so vem pelo
      // Realtime). Sem preservar, somem a cada poll e o INDISPONIVEL do DSE
      // pisca. Preserva so essas chaves, so se a API nao as trouxe e se
      // chegaram ha menos de 5 min; mais velhas que isso sao descartadas.
      setLatest(prev => {
        const agora = Date.now();
        const novo: Record<string, Record<string, any>> = {};
        for (const [id, daApi] of Object.entries(readings)) {
          const anterior = prev[id] ?? {};
          const preservadas: Record<string, any> = {};
          for (const k of ["dse_di", "dse_flex", "external_tank"]) {
            const r = anterior[k];
            if (daApi[k] == null && typeof r?.recebidoEm === "number" && agora - r.recebidoEm < 5 * 60 * 1000) {
              preservadas[k] = r;
            }
          }
          novo[id] = { ...daApi, ...preservadas };
        }
        return novo;
      });
      setLastUpdate(new Date().toLocaleTimeString("pt-BR"));
      try {
        const al = await api.get("/alerts/", { params: { status: "active", limit: 100 } });
        setAlerts(al.data);
      } catch { setAlerts([]); }
      setErroCarga("");
    } catch(e: any) {
      console.error(e);
      const st = e?.response?.status;
      const det = e?.response?.data?.erro || e?.response?.data?.detail;
      setErroCarga(det ? `${st ?? ""} ${det}`.trim() : `FALHA NA CARGA${st ? " (" + st + ")" : ""}`);
    }
    finally { setLoading(false); }
  }, []);

  // A busca so pode acontecer depois do login: o proxy exige o cookie de
  // sessao do CCO. Antes isso rodava na montagem, tomava 401, e a tela
  // ficava vazia ate o proximo ciclo de 60s.
  // enviarComando e declarado antes de loadAll; a ref evita depender da ordem.
  const loadAllRef = useRef<(() => void) | null>(null);
  useEffect(() => { loadAllRef.current = loadAll; }, [loadAll]);
  useEffect(() => { if (auth) loadAll(); }, [auth, loadAll]);
  useEffect(() => {
    if (!auth) return;
    const i = setInterval(loadAll, 20000);
    return () => clearInterval(i);
  }, [auth, loadAll]);

  // Assets numa ref para o Realtime nao reassinar a cada poll de 60s
  const assetsRef = useRef<any[]>([]);
  useEffect(() => { assetsRef.current = assets; }, [assets]);

  // --- Realtime: a leitura chega na hora, sem esperar o ciclo de 60s -------
  // Mesma tabela iot_readings que o painel do SGM Trensurb assina. Quem
  // preenche e o coletor Modbus; aqui so escutamos, nunca escrevemos. Sem
  // Supabase configurado o painel segue no polling, sem quebrar nada.
  useEffect(() => {
    if (!auth) return;
    const supabase = getSupabase();
    if (!supabase) return;

    const canal = supabase
      .channel("panel-cco-iot")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "iot_readings" },
        (payload: { new: unknown }) => {
          const row = payload.new as {
            sublocal?: string;
            readings?: Record<string, number>;
            updated_at?: string;
          };
          if (!row?.sublocal) return;

          const st = STATIONS.find(x => normSub(x.sublocal) === normSub(row.sublocal!));
          if (!st) return;

          const asset = assetsRef.current.find(a => a.tag === CODE_TO_TAG[st.code]);
          if (!asset) return;

          const quando = row.updated_at ?? new Date().toISOString();
          const brutas = row.readings ?? {};

          // O painel le por sensor_id; o coletor manda battery_voltage e aqui
          // o sensor se chama battery.
          
         const valores: Record<string, number> = { ...brutas };
if (brutas.battery_voltage != null) valores.battery = brutas.battery_voltage;

const mapa: Record<string, any> = {};
for (const [sensor, value] of Object.entries(valores)) {
  mapa[sensor] = { sensor_id: sensor, value, timestamp: quando };
}
// dse_flex e um array — nao entra no loop de number acima
if (Array.isArray((brutas as any).dse_flex)) {
  mapa["dse_flex"] = { sensor_id: "dse_flex", value: (brutas as any).dse_flex, timestamp: quando };
} 
// Estas chaves so chegam pelo Realtime (o poll nao as traz). recebidoEm diz
// ao loadAll por quanto tempo ainda pode preserva-las.
for (const k of ["dse_di", "dse_flex", "external_tank"]) {
  if (mapa[k]) mapa[k] = { ...mapa[k], recebidoEm: Date.now() };
}

          setLatest(prev => ({
            ...prev,
            [asset.id]: { ...(prev[asset.id] ?? {}), ...mapa },
          }));
          setLastUpdate(new Date().toLocaleTimeString("pt-BR"));
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(canal); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth]);

  const getAssetByCode = (code: string) => assets.find(a => a.tag === CODE_TO_TAG[code]);
  const getVal = (assetId: string, sensor: string) => latest[assetId]?.[sensor]?.value;
  const STEMAC_CODES = new Set(["AP","AN","NT","FT","MV","SL","PB","SC","SO","SUB"]);
  const row1 = STATIONS.slice(0,12);
  const row2 = STATIONS.slice(12,25);

  // Estado de cada estacao, calculado uma vez por render e usado pelo card e
  // pelo DetailPanel. Precedencia: (a) FORA_DE_SERVICO = INDISPONIVEL manual;
  // (b) sem comunicacao; (c) operando, mesmo com alarme; (d) parado com falha
  // = INDISPONIVEL automatico; (e) parado.
  const situacoes: Record<string, { running: boolean; noComm: boolean; indisp: Indisponibilidade | null }> = {};
  for (const station of STATIONS) {
    const assetId = getAssetByCode(station.code)?.id;
    const voltL1 = assetId ? getVal(assetId, "voltage_l1") : undefined;
    const isRunning = assetId ? getVal(assetId, "is_running") : undefined;
    const running = isRunning != null ? isRunning > 0 : (voltL1 != null && voltL1 > 50);
    const assetLatest = assetId ? latest[assetId] : undefined;
    const timestamps = assetLatest ? Object.values(assetLatest).map((r: any) => new Date(r.timestamp + "Z").getTime()).filter((t) => !isNaN(t)) : [];
    const lastReadingTime = timestamps.length > 0 ? Math.max(...timestamps) : null;
    const noComm = !assetId || lastReadingTime === null || (Date.now() - lastReadingTime) > 10 * 60 * 1000;
    const manual = FORA_DE_SERVICO[station.code];
    let indisp: Indisponibilidade | null = null;
    if (manual != null) {
      indisp = { motivos: [manual], manual: true };
    } else if (!noComm && !running) {
      const motivos = motivosFalha(station.code, assetId, alerts, assetLatest);
      if (motivos.length > 0) indisp = { motivos, manual: false };
    }
    situacoes[station.code] = { running, noComm, indisp };
  }

  if (!auth) return (
    <div className="min-h-screen bg-black flex items-center justify-center font-mono" style={{background:"#050505"}}>
      <div className="border border-green-800 rounded p-8 w-80" style={{background:"#0a0a0a"}}>
        <div className="text-center mb-6">
          <div className="text-green-400 text-lg font-bold tracking-widest mb-1">TRENSURB - SENERG</div>
          <div className="text-green-700 text-xs">PAINEL DE MONITORAMENTO CCO</div>
          <div className="text-yellow-500 text-xs mt-2">SISTEMA EM IMPLANTACAO</div>
        </div>
        <div className="mb-4">
          <label className="text-green-600 text-xs block mb-2">SENHA DE ACESSO</label>
          <input type="password" className="w-full bg-black border border-green-800 text-green-400 px-3 py-2 rounded text-sm focus:outline-none focus:border-green-500 font-mono"
            value={senha} onChange={e=>{setSenha(e.target.value);setErroSenha(false);}}
            onKeyDown={e=>{if(e.key==="Enter"){entrar();}}}
            placeholder="**********" autoFocus />
          {erroSenha && <p className="text-red-500 text-xs mt-1">{msgSenha}</p>}
        </div>
        <button onClick={entrar} disabled={entrando}
          className="w-full py-2 border border-green-700 text-green-400 rounded text-sm hover:bg-green-900 transition-colors font-mono">
          {entrando ? "VERIFICANDO..." : "ACESSAR"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono overflow-hidden" style={{background:"#050505"}}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-green-900" style={{background:"#080808"}}>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
          <span className="text-green-400 text-sm font-bold tracking-widest">TRENSURB - SENERG</span>
          <span className="text-green-700 text-xs">SISTEMA DE MONITORAMENTO DE GERADORES</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2" style={{fontSize:"9px",color:"#666"}}>
            {([["#4488ff","PARADO","solid"],["#ff3333","OPERANDO","solid"],["#ffd700","SEM SINAL","solid"],[COR_INDISPONIVEL,"INDISPONIVEL","dashed"]] as [string,string,string][]).map(([cor,rotulo,borda])=>(
              <span key={rotulo} className="flex items-center gap-1">
                <span className="inline-block rounded-sm" style={{width:8,height:8,border:`1px ${borda} ${cor}`,background:cor===COR_INDISPONIVEL?cor:`${cor}55`}}/>
                <span style={{color:cor,opacity:0.8}}>{rotulo}</span>
              </span>
            ))}
          </span>
          {loading && <span className="text-yellow-400 text-xs animate-pulse">CARREGANDO...</span>}
          {operador ? (
            <span className="flex items-center gap-2">
              <span className="text-green-400 text-xs font-bold tracking-wider">OP: {operador}</span>
              <button onClick={encerrarOperacao} className="text-green-800 text-xs hover:text-green-500">SAIR</button>
            </span>
          ) : (
            <button onClick={()=>{setOpErro("");setModalOp(true);}}
              className="text-xs px-2 py-1 rounded"
              style={{border:"1px solid #005522",color:"#00aa55"}}>
              OPERAR
            </button>
          )}
          {erroCarga && <span className="text-red-400 text-xs" title={erroCarga}>{erroCarga}</span>}
          <span className="text-green-600 text-xs">ATUALIZACAO: {lastUpdate||"--:--:--"}</span>
          {coletorStatus !== null && (
            <span className="text-xs px-2 py-0.5 rounded font-mono"
              style={{
                border: `1px solid ${coletorStatus.online ? "#00aa55" : "#ff5533"}`,
                color: coletorStatus.online ? "#00ff88" : "#ff6644",
                background: coletorStatus.online ? "#001a0a" : "#1a0500",
              }}>
              {coletorStatus.online
                ? `COLETOR ATIVO · ${coletorStatus.minutes_ago === 0 ? "agora" : `${coletorStatus.minutes_ago}min`}`
                : `COLETOR OFFLINE · ${coletorStatus.minutes_ago !== null ? `${coletorStatus.minutes_ago}min atrás` : "nunca leu"}`}
            </span>
          )}
          <a href="/auditoria" className="text-green-600 text-xs hover:text-green-400 border border-green-900 px-2 py-0.5 rounded">AUDITORIA</a>
          <button onClick={()=>document.documentElement.requestFullscreen()} className="text-green-600 text-xs hover:text-green-400 border border-green-900 px-2 py-0.5 rounded">TELA CHEIA</button>
          <div className="w-2 h-2 rounded-full bg-green-400"/>
        </div>
      </div>
      <div className="p-2 flex flex-col gap-2 h-[calc(100vh-48px)]">
        {[row1,row2].map((row,rowIdx)=>(
          <div key={rowIdx} className="flex-1 grid gap-2" style={{gridTemplateColumns:"repeat(13,1fr)"}}>
            {row.map((station)=>{
              const asset=getAssetByCode(station.code);
              const assetId=asset?.id;
              const mode=assetId?getVal(assetId,"mode"):undefined;
              const fuel=assetId?getVal(assetId,"fuel_level"):undefined;
              const gridV=assetId?getVal(assetId,"grid_voltage_l1"):undefined;
              const voltL1=assetId?getVal(assetId,"voltage_l1"):undefined;
              const temp=assetId?getVal(assetId,"temperature"):undefined;
              const battery=assetId?getVal(assetId,"battery"):undefined;
              // running, noComm e indisponibilidade vem de `situacoes` (precedencia la).
              const {running,noComm,indisp}=situacoes[station.code];
              const indisponivel=indisp!=null;
              const borderColor=indisponivel?COR_INDISPONIVEL:noComm?"#ffd700":running?"#ff3333":"#4488ff";
              const isStemac=STEMAC_CODES.has(station.code);
              const typeColor=isStemac?"#00bfff":"#ff8c00";
              const typeLabel=isStemac?"STEMAC":"DSE";
              return (
                <div key={station.code} className="flex flex-col rounded cursor-pointer transition-all hover:brightness-125"
                  style={indisponivel
                    ? {border:`3px dashed ${COR_INDISPONIVEL}`,background:COR_INDISPONIVEL_FUNDO,boxShadow:"0 0 14px rgba(168,85,247,0.55)"}
                    : {border:`1px solid ${borderColor}`,background:"#0a0a0a"}}
                  onClick={()=>setSelected({station,asset})}>
                  <div className="flex items-center justify-between px-2 py-1" style={{background:"#0f0f0f",borderBottom:`1px solid ${borderColor}33`}}>
                    <div className="flex items-center gap-1">
                      <span className="font-bold" style={{color:typeColor,fontSize:"20px"}}>{station.code}</span>
                      <span className="font-bold" style={{color:typeColor,fontSize:"8px",opacity:0.85}}>{typeLabel}</span>
                    </div>
                    <span className="text-xs" style={{color:borderColor,fontSize:"9px"}}>{mode===1?"AUTO":mode===0?"MAN":"---"}</span>
                    <div className={`w-2 h-2 rounded-full${indisponivel?" animate-pulse":""}`} style={{background:borderColor}}/>
                  </div>
                  <div className="flex items-center justify-center p-1" style={{height:"calc(100% - 48px)"}}>
                    <GeneratorSVG mode={mode} fuelLevel={fuel} gridVoltage={gridV} voltageL1={voltL1} running={running} temp={temp} battery={battery} noComm={noComm} indisponivel={indisponivel}/>
                  </div>
                  <div className="flex justify-between px-2 py-1 text-xs" style={{borderTop:`1px solid ${borderColor}33`}}>
                    <span style={{color:"#888"}}>{temp!=null?Math.round(Number(temp))+"C":"--"}</span>
                    <span style={{color:"#00cc44"}}>{gridV!=null?Math.round(Number(gridV))+"V":"---"}</span>
                    <span style={{color:fuel>50?"#00aa00":fuel>20?"#ffd700":"#ff0000"}}>{fuel!=null?fuel+"%":"--"}</span>
                    {station.code === "RD" && (() => {
                      const tq = assetId ? tanqueAux(getVal(assetId,"dse_flex")) : null;
                      if (tq == null) return null;
                      return (
                        <span style={{color:tq===1?"#00aa00":"#ff0000"}}>
                          {tq === 1 ? "EXT:CHEIO" : "EXT:BAIXO"}
                        </span>
                      );
                    })()}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      {(()=>{
        const agora = Date.now();
        const vivos = Array.from(new Map(alerts.filter((al)=>{
          if (!al.metric_name) return true;
          const s = latest[al.asset_id];
          if (!s) return true;
          const v = s[al.metric_name]?.value;
          if (v==null) return true;
          if (al.metric_name==="fuel_level") return v < (al.threshold??50);
          if (al.metric_name==="temperature") return v > (al.threshold??80);
          if (al.metric_name==="battery_voltage") return v < (al.threshold??11);
          return true;
        }).map((a)=>[a.title,a])).values());
        if (!vivos.length) return null;
        return (
          <div className="mx-2 mb-2 rounded border border-red-900" style={{background:'#0a0000',maxHeight:'160px',overflowY:'auto'}}>
            <div className="flex items-center gap-2 px-2 py-1 border-b border-red-900">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"/>
              <span className="text-red-400 text-xs font-bold tracking-wider">ALARMES ATIVOS</span>
            </div>
            <div style={{columnCount:3,columnGap:'16px',padding:'4px 8px'}}>
              {vivos.map((alert,idx)=>(
                <div key={idx} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{background:alert.severity==='high'?'#ef4444':'#eab308'}}/>
                  <span style={{fontSize:'14px',fontWeight:'bold',color:alert.severity==='high'?'#f87171':'#facc15',whiteSpace:'nowrap'}}>{alert.title}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })()}
      {selected&&(
        <DetailPanel
          station={selected.station}
          asset={selected.asset}
          vals={selected.asset?latest[selected.asset.id]||{}:{}}
          indisponibilidade={situacoes[selected.station.code]?.indisp ?? null}
          onClose={()=>{setSelected(null);setCmdMsg(null);}}
          onCommand={enviarComando}
          operador={operador}
          onIdentificar={()=>{setOpErro("");setModalOp(true);}}
          cmdLoading={cmdLoading}
          cmdMsg={cmdMsg}
        />
      )}

      {modalOp && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{background:"rgba(0,0,0,0.85)"}}>
          <div className="border border-green-800 rounded p-6 w-80" style={{background:"#0a0a0a"}}>
            <div className="text-green-400 text-sm font-bold tracking-widest mb-1">IDENTIFICACAO DO OPERADOR</div>
            <div className="text-green-800 text-xs mb-4">Use seu usuario do SGM. Todo comando fica registrado no seu nome.</div>

            <label className="text-green-600 text-xs block mb-1">USUARIO</label>
            <input type="email" autoFocus
              className="w-full bg-black border border-green-800 text-green-400 px-3 py-2 rounded text-sm mb-3 focus:outline-none focus:border-green-500 font-mono"
              value={opEmail} onChange={e=>{setOpEmail(e.target.value);setOpErro("");}} />

            <label className="text-green-600 text-xs block mb-1">SENHA</label>
            <input type="password"
              className="w-full bg-black border border-green-800 text-green-400 px-3 py-2 rounded text-sm focus:outline-none focus:border-green-500 font-mono"
              value={opSenha} onChange={e=>{setOpSenha(e.target.value);setOpErro("");}}
              onKeyDown={e=>{if(e.key==="Enter")identificar();}} />

            {opErro && <p className="text-red-500 text-xs mt-2">{opErro}</p>}

            <div className="flex gap-2 mt-4">
              <button onClick={()=>{setModalOp(false);setOpSenha("");setOpErro("");}}
                className="flex-1 py-2 border border-green-900 text-green-700 rounded text-sm font-mono">
                CANCELAR
              </button>
              <button onClick={identificar} disabled={opEntrando}
                className="flex-1 py-2 border border-green-700 text-green-400 rounded text-sm hover:bg-green-900 font-mono disabled:opacity-40">
                {opEntrando ? "VERIFICANDO..." : "ENTRAR"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
