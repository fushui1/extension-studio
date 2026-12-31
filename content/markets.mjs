import {languages, labels, messages} from './languages.mjs'
import {toolContent} from './tools.mjs'

function translated(text, languages) {
  const result=Object.fromEntries(languages.map(lang=>[lang,{}]))
  for(const line of text.trim().split('\n')) {
    const [key,...values]=line.split('|')
    if(values.length!==languages.length || values.some(s=>!s.trim())) throw Error('Incomplete translation '+key)
    languages.forEach((lang,i)=>{result[lang][key]=values[i]})
  }
  return result
}

const translations = translated(`
table|TSV を CSV に変換|TSV in CSV umwandeln|Convertir TSV a CSV|Converter TSV em CSV
tableDescription|Excel や Google スプレッドシートから表を貼り付け、重複行を削除して UTF-8 の CSV を保存できます。列数の不一致も確認できます。|Kopieren Sie Zellen aus Excel oder Google Tabellen. Prüfen Sie die Spaltenzahl, entfernen Sie doppelte Zeilen und laden Sie die CSV als UTF-8 herunter.|Pega celdas de Excel o de Hojas de cálculo de Google. Comprueba las columnas, elimina filas duplicadas y descarga un CSV en UTF-8.|Cole células do Excel ou do Planilhas Google, confira as colunas, remova linhas duplicadas e baixe o CSV em UTF-8.
paste|タブ区切りで 2 列以上を貼り付け|Mindestens zwei Spalten mit Tabulatoren einfügen|Pega dos o más columnas separadas por tabulaciones|Cole duas ou mais colunas separadas por tabulação
unique|同一行を削除|Identische Zeilen entfernen|Quitar filas idénticas|Remover linhas idênticas
tableHint|見出しも 1 行として数えます。各行の列数をそろえてください。|Die Kopfzeile zählt mit. Jede Zeile muss gleich viele Spalten haben.|El recuento incluye la cabecera. Todas las filas deben tener el mismo número de columnas.|O total inclui o cabeçalho. Todas as linhas precisam ter o mesmo número de colunas.
rowCheck|重複と価格を確認|Doppelte Zeilen prüfen|Comprueba los duplicados|Confira as duplicatas
tableCheck|重複行を削除すると 4 行が 3 行になります。最後の行の価格を 90.00 に変えると、同じ型番でも 2 行が残ります。|Entfernen Sie Duplikate. Aus vier Zeilen werden drei. Ändern Sie den letzten Preis auf 90,00. Jetzt bleiben beide Monitore erhalten.|Al quitar duplicados, las cuatro filas quedan en tres. Cambia el último precio a 90,00 y se conservarán los dos monitores.|Ao remover duplicatas, as quatro linhas viram três. Mude o último preço para 90,00 e os dois monitores serão mantidos.
zeros|000941 が 941 になるのはなぜ？|Warum wird aus 000941 die Zahl 941?|¿Por qué aparece 941 en vez de 000941?|Por que 000941 aparece como 941?
zeroHelp|プレビューに 000941 があれば、Excel の取り込み時に ID 列を文字列に指定します。貼り付け時点で 941 なら元データを確認します。|Steht in der Vorschau 000941, wählen Sie beim Import für die ID-Spalte den Typ Text. Steht dort schon 941, prüfen Sie die Quelldaten.|Si la vista previa muestra 000941, importa la columna ID como texto. Si ya aparece 941, revisa el valor de origen.|Se a prévia exibir 000941, importe a coluna ID como texto. Se já aparecer 941, confira a origem.
quote|値にカンマや引用符が含まれる場合は？|Was passiert mit Dezimalkommas und Anführungszeichen?|¿Qué ocurre con las comas y las comillas?|Como ficam as vírgulas e aspas?
quoteHelp|カンマを含む値は引用符で囲み、内部の引用符は二重にします。数式に見える値には先頭にアポストロフィが付きます。|12,50 wird in Anführungszeichen gesetzt. Innere Anführungszeichen werden verdoppelt. Formelartige Werte erhalten ein Apostroph am Anfang.|El valor 12,50 se entrecomilla. Las comillas internas se duplican y los valores que parecen fórmulas reciben un apóstrofo inicial.|O valor 12,50 fica entre aspas. As aspas internas são duplicadas e os valores semelhantes a fórmulas recebem um apóstrofo no início.
item|商品|Artikel|Artículo|Produto
price|価格|Preis|Precio|Preço
mouse|マウス, 黒|Maus, schwarz|Ratón, negro|Mouse, preto
monitor|モニター|Monitor|Monitor|Monitor
sop|作業手順書テンプレート作成ツール|SOP-Vorlage als Markdown erstellen|Crear una plantilla de procedimiento operativo|Criar um modelo de procedimento operacional padrão
sopDescription|作業メモを手順書やチェックリストに変換します。担当者、完了条件、中止条件を記入し、Markdown で保存できます。|Erstellen Sie eine Arbeitsanweisung mit Zuständigkeit, Prüfschritten und Abbruchkriterium. Speichern Sie die SOP als Markdown-Checkliste.|Convierte tus notas en un procedimiento operativo estándar (POE). Añade responsable, resultado y excepciones. Descarga la lista en Markdown.|Transforme anotações em um procedimento operacional padrão (POP). Defina o responsável, as etapas e as exceções e baixe a lista em Markdown.
task|作業名|Aufgabe|Tarea|Tarefa
stepLabel|1 行につき 1 操作|Ein Schritt pro Zeile|Un paso por línea|Uma etapa por linha
checkbox|チェックボックスを使う|Kontrollkästchen verwenden|Usar casillas de verificación|Usar caixas de seleção
invoice|請求金額の確認|Rechnungsbetrag prüfen|Comprobar una factura|Conferir uma fatura
team|経理担当|Buchhaltung|Equipo de facturación|Equipe de faturamento
action1|Union Parts Ltd の行を探す。|Die Zeile von Union Parts Ltd suchen.|Busca la fila de Union Parts Ltd.|Localize a linha de Union Parts Ltd.
action2|金額が 320.00 米ドルか確認する。|Den Betrag mit 320,00 USD vergleichen.|Compara el importe con 320,00 USD.|Compare o valor com US$ 320,00.
action3|一致したら Review Amount を押す。|Bei Übereinstimmung Review Amount wählen.|Si coincide, selecciona Review Amount.|Se estiver correto, clique em Review Amount.
done|ボタンが Reviewed に変わる。|Auf der Schaltfläche steht Reviewed.|El botón muestra Reviewed.|O botão passa a mostrar Reviewed.
exception|金額が異なる場合は経理責任者に連絡する。|Bei Abweichungen die Buchhaltungsleitung informieren.|Si difiere, avisa a la persona responsable de facturación.|Se o valor divergir, avise a liderança do setor.
sopHint|空行と未記入の任意項目は省略されます。|Leerzeilen und nicht ausgefüllte optionale Felder entfallen.|Se omiten las líneas en blanco y los campos opcionales vacíos.|Linhas em branco e campos opcionais vazios são omitidos.
reader|別の人に手順を試してもらう|Die Anleitung gegenlesen lassen|Prueba las instrucciones con otra persona|Peça a outra pessoa para testar
sopCheck|302 ドルの場合はボタンを押す前に止まれるか確認します。320 ドルなら完了後に Reviewed を指し示せることを確かめます。|Fragen Sie einen Kollegen, was bei 302 USD zu tun ist. Er sollte vor dem Klick anhalten. Bei 320 USD ist Reviewed die sichtbare Bestätigung.|Pregunta qué haría otra persona si viera 302 USD. Debería detenerse antes del clic. Para 320 USD debería poder señalar Reviewed como confirmación.|Pergunte a um colega o que faria se visse US$ 302. Ele deve parar antes do clique. Para US$ 320, deve identificar Reviewed como confirmação.
numbers|番号とチェックボックスの使い分けは？|Wann sind Nummern besser?|¿Cuándo conviene numerar los pasos?|Quando numerar as etapas?
numberHelp|順番が重要な作業には番号を、繰り返し実行して進捗を追う作業にはチェックボックスを選びます。|Nutzen Sie Nummern bei fester Reihenfolge. Kontrollkästchen helfen beim Abarbeiten wiederkehrender Aufgaben.|Usa números si el orden importa y casillas para marcar lo hecho en cada ejecución.|Use números quando a ordem importar e caixas para acompanhar o progresso a cada execução.
edit|後から編集できますか？|Wie bearbeite ich die Datei später?|¿Cómo edito el archivo después?|Como editar o arquivo depois?
editHelp|procedure.md をテキストエディターで開きます。画像は別途追加し、共有前に機密情報を確認してください。|Öffnen Sie procedure.md im Texteditor. Ergänzen Sie bei Bedarf Screenshots und prüfen Sie diese vor dem Teilen.|Abre procedure.md en un editor de texto. Añade las capturas por separado y revísalas antes de compartirlas.|Abra procedure.md em um editor de texto. Adicione as capturas à parte e revise antes de compartilhar.
email|テスト用メールアドレス一括生成|Test-E-Mail-Adressen generieren|Generador de correos de prueba|Gerador de e-mails de teste
emailDescription|フォーム検証用の架空のアドレスを最大 1000 件作成します。確認欄の一致、不一致、空欄を CSV で保存できます。|Generieren Sie bis zu 1000 fiktive Adressen für Formulartests. Prüfen Sie passende, abweichende und leere Bestätigungsfelder per CSV.|Genera hasta 1000 direcciones ficticias para probar formularios. Exporta un CSV con confirmaciones iguales, distintas y vacías.|Gere até 1000 endereços fictícios para testar formulários. Exporte um CSV com confirmações iguais, diferentes e em branco.
prefix|アドレスの接頭辞|Präfix|Prefijo|Prefixo
quantity|件数（1～1000）|Anzahl (1–1000)|Cantidad (1–1000)|Quantidade (1–1000)
start|開始番号|Startnummer|Número inicial|Número inicial
mixed|3 パターンを順に繰り返す|Alle drei Fälle im Wechsel|Alternar los tres casos|Alternar os três casos
match|一致|Übereinstimmung|Coincidencia|Iguais
mismatch|不一致|Abweichung|Sin coincidencia|Diferentes
blank|確認欄が空|Leere Bestätigung|Confirmación vacía|Confirmação vazia
list|1 行に 1 アドレス|Eine Adresse pro Zeile|Una dirección por línea|Um endereço por linha
emailHint|@example.test はテスト専用です。受信箱はありません。|Adressen mit @example.test haben kein Postfach. Nur für Tests verwenden.|Las direcciones @example.test no tienen buzón. Úsalas solo en pruebas.|Os endereços @example.test não têm caixa de entrada. Use apenas em testes.
three|確認欄の 3 パターンを検証|Drei Bestätigungsfälle prüfen|Prueba las tres confirmaciones|Teste as três confirmações
emailCheck|最初は 2 つの値が一致します。次は確認用の値に -other が付き、最後は空欄です。入力必須かつ一致が必要なら最初だけ成功します。|In der ersten Zeile sind beide Werte gleich. Die zweite ergänzt -other, die dritte lässt das zweite Feld leer. Bei Pflichtfeldern mit Gleichheitsprüfung sollte nur die erste bestehen.|La primera pareja coincide. La segunda añade -other y la tercera deja la confirmación vacía. Si la coincidencia es obligatoria, solo debe pasar la primera.|Na primeira linha os valores são iguais. A segunda acrescenta -other e a terceira deixa a confirmação vazia. Se a igualdade for obrigatória, só a primeira deve passar.
inbox|確認コードを受信できますか？|Kann ich Bestätigungscodes empfangen?|¿Puedo recibir códigos de verificación?|Posso receber códigos de verificação?
inboxHelp|受信はできません。配信テストには管理下のテスト用受信箱を使用してください。|Nein. Verwenden Sie für Zustelltests ein eigenes Testpostfach.|No. Para probar la entrega, usa un buzón que controles.|Não. Para testar a entrega, use uma caixa de entrada que você controle.
repeat|次の 100 件を作るには？|Wie erstelle ich die nächsten 100 Adressen?|¿Cómo genero otras 100 direcciones?|Como gerar mais 100 endereços?
repeatHelp|1～100 の次は開始番号を 101 にします。同じ値を入力すると同じテストデータを再現できます。|Nach 1 bis 100 beginnen Sie bei 101. Dieselben Einstellungen erzeugen dieselben Testdaten.|Después de 1 a 100, empieza en 101. La misma configuración reproduce los mismos datos.|Depois de 1 a 100, comece em 101. As mesmas configurações reproduzem os mesmos dados.
`,languages.slice(2))

export function marketTool(id,lang) {
  const base = toolContent(id,lang==='zh-Hans')
  if(['en','zh-Hans'].includes(lang)) return base
  const t=translations[lang], m=messages[lang], l=labels[lang]
  const content=(title,description,hint,example,check,questions,fields)=>({
    title,meta:title,description,source:l.input,result:l.result,hint,example,check,questions,
    fields:base.fields.map((f,i)=>({...f,...fields[i]}))
  })
  if(id==='tablattice') {
    const price = lang==='ja' ? ['35.00','89.00'] : ['35,00','89,00']
    const monitor='000942\t'+t.monitor+' 27"\t'+price[1]
    return content(t.table,t.tableDescription,t.tableHint,t.rowCheck,t.tableCheck,[[t.zeros,t.zeroHelp],[t.quote,t.quoteHelp]],[
      {label:t.paste,value:['ID\t'+t.item+'\t'+t.price,'000941\t'+t.mouse+'\t'+price[0],monitor,monitor].join('\n')},{label:t.unique}
    ])
  }
  if(id==='guiderivet')return content(t.sop,t.sopDescription,t.sopHint,t.reader,t.sopCheck,[[t.numbers,t.numberHelp],[t.edit,t.editHelp]],[
    {label:t.task,value:t.invoice},{label:m.owner,value:t.team},{label:t.stepLabel,value:[t.action1,t.action2,t.action3].join('\n')},
    {label:m.expected,value:t.done},{label:m.stop,value:t.exception},{label:t.checkbox}
  ])
  const options=[t.mixed,t.match,t.mismatch,t.blank,t.list]
  return content(t.email,t.emailDescription,t.emailHint,t.three,t.emailCheck,[[t.inbox,t.inboxHelp],[t.repeat,t.repeatHelp]],[
    {label:t.prefix},{label:t.quantity},{label:t.start},{label:l.result,options:base.fields[3].options.map(([k],i)=>[k,(i===4?'TXT':'CSV')+' · '+options[i]])}
  ])
}
