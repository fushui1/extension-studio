export const locales = {en:'English','zh-Hans':'简体中文',ja:'日本語',de:'Deutsch',es:'Español','pt-BR':'Português (Brasil)'}
export const languages = Object.keys(locales)
export const localPath = (base,lang) => base + (lang === 'en' ? '' : lang.toLowerCase() + '/')

// Rows always follow the order of locales above. Fail a build if a translation is missing.
export function dictionary(source) {
  const all = Object.fromEntries(languages.map(lang=>[lang,{}]))
  for (const line of source.trim().split('\n')) {
    const [key,...values] = line.split('|')
    if (values.length !== languages.length || values.some(v=>!v.trim()) || Object.hasOwn(all.en,key)) {
      throw Error('Check translations for '+key)
    }
    languages.forEach((lang,i)=>{all[lang][key]=values[i]})
  }
  return all
}

export const labels = dictionary(`
skip|Skip to content|跳到正文|本文へ|Zum Inhalt|Saltar al contenido|Ir para o conteúdo
language|Language|语言|言語|Sprache|Idioma|Idioma
all|All tools|全部工具|すべてのツール|Alle Tools|Todas las herramientas|Todas as ferramentas
more|Free web tools|免费网页工具|無料のウェブツール|Kostenlose Webtools|Herramientas gratis|Ferramentas grátis
help|Support|帮助|サポート|Hilfe|Ayuda|Suporte
privacy|Privacy|隐私政策|プライバシー|Datenschutz|Privacidad|Privacidade
pricing|Pricing|价格|料金|Preise|Precios|Preços
add|Add to %|添加到 %|% に追加|Für %|Añadir a %|Adicionar ao %
try|Try the example|试做示例|サンプルで試す|Beispiel ausprobieren|Probar el ejemplo|Testar o exemplo
demo|Open sample page|打开示例页|サンプルを開く|Beispiel öffnen|Abrir página de ejemplo|Abrir página de exemplo
guide|Full guide in English|英文详细教程|詳しい手順（英語）|Anleitung auf Englisch|Guía completa en inglés|Guia completo em inglês
screen|Extension screenshot in English|扩展界面截图（英文）|拡張機能の画面（英語）|Erweiterung in englischer Sprache|Captura de la extensión en inglés|Captura da extensão em inglês
steps|Follow the steps|操作步骤|手順|Schritt für Schritt|Paso a paso|Passo a passo
faq|Common questions|常见问题|よくある質問|Häufige Fragen|Preguntas frecuentes|Perguntas frequentes
related|Related tools|相关工具|関連ツール|Passende Tools|Herramientas relacionadas|Ferramentas relacionadas
input|Input|输入|入力|Eingabe|Entrada|Entrada
result|Preview|预览|プレビュー|Vorschau|Vista previa|Prévia
sample|Load example|载入示例|例を読み込む|Beispiel laden|Cargar ejemplo|Carregar exemplo
clear|Clear|清空|クリア|Leeren|Borrar|Limpar
copy|Copy|复制|コピー|Kopieren|Copiar|Copiar
private|Free to use. Your input stays in this tab. Save the result before leaving.|免费使用。输入仅在本页处理，离开前请保存结果。|無料で使えます。入力内容はこのタブ内で処理されます。移動する前に結果を保存してください。|Kostenlos. Die Eingaben bleiben in diesem Tab. Ergebnis vor dem Verlassen speichern.|Gratis. Los datos se procesan en esta pestaña. Guarda el resultado antes de salir.|Grátis. Os dados são processados nesta aba. Salve o resultado antes de sair.
noscript|Enable JavaScript to edit the example.|开启 JavaScript 即可编辑示例。|編集には JavaScript を有効にしてください。|Zum Bearbeiten JavaScript aktivieren.|Activa JavaScript para editar el ejemplo.|Ative o JavaScript para editar o exemplo.
`)

export const messages = dictionary(`
download|Download|下载|ダウンロード|Herunterladen|Descargar|Baixar
copied|Copied to clipboard|已复制到剪贴板|コピーしました|Kopiert|Copiado|Copiado
manual|Result selected. Copy it manually.|已选中结果，请手动复制。|選択した結果を手動でコピーしてください。|Ergebnis markiert. Bitte manuell kopieren.|Resultado seleccionado. Cópialo manualmente.|Resultado selecionado. Copie manualmente.
empty|Paste a table or load the example.|请粘贴表格或载入示例。|表を貼り付けるか、例を読み込んでください。|Tabelle einfügen oder Beispiel laden.|Pega una tabla o carga el ejemplo.|Cole uma tabela ou carregue o exemplo.
size|Limit: 500,000 characters.|最多 50 万字符。|上限は 50 万文字です。|Bis zu 500.000 Zeichen.|Máximo de 500 000 caracteres.|Limite de 500.000 caracteres.
quote|Check the double quotes in row %.|请检查第 % 行的双引号。|% 行目の引用符を確認してください。|Anführungszeichen in Zeile % prüfen.|Revisa las comillas de la fila %.|Verifique as aspas na linha %.
width|Column count differs in row %. Check the separator.|第 % 行列数不一致，请检查分隔符。|% 行目の列数が異なります。区切り文字を確認してください。|Abweichende Spaltenzahl in Zeile %. Trennzeichen prüfen.|La fila % tiene otro número de columnas. Revisa el separador.|Número de colunas diferente na linha %. Confira o separador.
separator|Select the correct separator and include at least two columns.|请检查分隔符并粘贴至少两列。|区切り文字を確認し、2 列以上貼り付けてください。|Trennzeichen prüfen und mindestens zwei Spalten einfügen.|Comprueba el separador e incluye al menos dos columnas.|Confira o separador e inclua pelo menos duas colunas.
shape|Rows × columns|行 × 列|行数 × 列数|Zeilen × Spalten|Filas × columnas|Linhas × colunas
removed|Duplicates removed|已删除重复行|削除した重複行|Entfernte Duplikate|Duplicados eliminados|Duplicatas removidas
guard|Formula-like values prefixed with an apostrophe|已添加单引号的疑似公式|先頭にアポストロフィを加えた数式候補|Formelartige Werte mit vorangestelltem Apostroph|Valores con aspecto de fórmula protegidos con apóstrofo|Valores semelhantes a fórmulas com apóstrofo no início
required|Enter a title and at least one step.|请填写标题和至少一个操作步骤。|タイトルと手順を 1 つ以上入力してください。|Titel und mindestens einen Schritt eingeben.|Escribe un título y al menos un paso.|Informe o título e pelo menos uma etapa.
owner|Owner|负责人|担当者|Verantwortlich|Responsable|Responsável
procedure|Procedure|操作步骤|作業手順|Ablauf|Procedimiento|Procedimento
expected|Expected result|验收标准|完了条件|Erwartetes Ergebnis|Resultado esperado|Resultado esperado
stop|When to stop|异常处理|中止条件|Abbruchkriterium|Cuándo detenerse|Quando parar
steps|Steps|步骤数|手順数|Schritte|Pasos|Etapas
prefix|Start with a letter. Use up to 24 ASCII letters, digits, hyphens or underscores.|以英文字母开头，最多 24 位，允许英文字母、数字、短横线和下划线。|半角英字で始め、英数字、ハイフン、下線を 24 文字以内で入力してください。|Mit einem Buchstaben beginnen. Maximal 24 Zeichen aus A–Z, a–z, Ziffern, Bindestrich oder Unterstrich.|Empieza por una letra. Usa hasta 24 caracteres entre A–Z, a–z, números, guion y guion bajo.|Comece com uma letra. Use até 24 caracteres entre A–Z, a–z, números, hífen e sublinhado.
range|Use integers. Quantity 1–1,000 and first ID 1–999,999.|数量为 1 至 1000，起始编号为 1 至 999999，请输入整数。|件数は 1～1000、開始番号は 1～999999 の整数です。|Ganze Zahlen eingeben. Anzahl 1–1000, Startnummer 1–999999.|Usa números enteros. Cantidad de 1 a 1000 y número inicial de 1 a 999999.|Use números inteiros. Quantidade de 1 a 1000 e número inicial de 1 a 999999.
cases|Test cases|测试用例数|テスト件数|Testfälle|Casos de prueba|Casos de teste
max|Choose an integer from 1 to 1000.|请输入 1 到 1000 的整数。|1〜1000 の整数を指定してください。|Ganze Zahl von 1 bis 1000 eingeben.|Elige un número entero entre 1 y 1000.|Escolha um número inteiro de 1 a 1000.
same|Choose two different separators.|请选择不同的输入和输出分隔符。|異なる区切り文字を指定してください。|Zwei verschiedene Trennzeichen wählen.|Elige dos separadores distintos.|Escolha dois separadores diferentes.
`)
