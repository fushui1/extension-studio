import {dictionary} from './languages.mjs'

export const redact = dictionary(`
title|Redact a screenshot online|在线给截图打黑框|スクショの個人情報を黒塗りする|Screenshot online schwärzen|Ocultar datos en una captura de pantalla|Ocultar dados em uma captura de tela
description|Cover names, email addresses and order numbers with solid rectangles. Edit locally and download a new PNG with the covered areas painted black.|用不透明黑框遮盖姓名、邮箱和订单号。在本机编辑，下载一张已将遮盖区域涂黑的新 PNG 图片。|名前、メールアドレス、注文番号を不透明な黒い四角で隠します。ブラウザ内で処理し、塗りつぶした画像を新しい PNG として保存できます。|Namen, E-Mail-Adressen und Bestellnummern mit deckenden Rechtecken abdecken. Das Bild bleibt im Browser. Speichern Sie eine neue PNG-Datei mit geschwärzten Bereichen.|Tapa nombres, correos y números de pedido con rectángulos opacos. Edita en tu navegador y descarga una copia PNG con las zonas seleccionadas en negro.|Cubra nomes, e-mails e números de pedido com retângulos opacos. Edite no navegador e baixe uma nova imagem PNG com as áreas selecionadas em preto.
choose|Choose an image|选择本地图片|画像を選択|Bild auswählen|Elegir imagen|Escolher imagem
undo|Undo last rectangle|撤销上一个黑框|直前の黒塗りを取り消す|Letzte Fläche entfernen|Deshacer último rectángulo|Desfazer último retângulo
drag|Drag across the image or enter coordinates in pixels. Check all four edges before downloading.|拖动鼠标或手指画框，也可输入像素坐标。下载前请检查四条边都遮好了。|ドラッグするか、ピクセル単位で座標を入力します。保存前に四隅まで隠れているか確認してください。|Ziehen Sie ein Rechteck auf oder geben Sie Pixelkoordinaten ein. Kontrollieren Sie alle vier Ränder vor dem Speichern.|Arrastra sobre la imagen o escribe las coordenadas en píxeles. Revisa los cuatro bordes antes de descargar.|Arraste sobre a imagem ou digite as coordenadas em pixels. Confira as quatro bordas antes de baixar.
coords|Cover by coordinates|按坐标遮盖|座標を指定して塗りつぶす|Fläche nach Koordinaten|Cubrir por coordenadas|Cobrir por coordenadas
width|Width|宽度|幅|Breite|Ancho|Largura
height|Height|高度|高さ|Höhe|Alto|Altura
add|Apply rectangle|添加黑框|塗りつぶす|Fläche schwärzen|Cubrir zona|Cobrir área
count|Rectangles|黑框数量|黒塗り箇所|Flächen|Rectángulos|Retângulos
error|Use a valid PNG or JPEG up to 12 MB, 16 megapixels and 8192 px per side.|请选择有效的 PNG 或 JPEG，最大 12 MB、1600 万像素，单边不超过 8192 像素。|12 MB、1600 万画素、各辺 8192 px 以内の PNG または JPEG を選択してください。|Gültige PNG- oder JPEG-Datei bis 12 MB, 16 Megapixel und 8192 px pro Seite wählen.|Usa un PNG o JPEG válido de hasta 12 MB, 16 megapíxeles y 8192 px por lado.|Use um PNG ou JPEG válido com até 12 MB, 16 megapixels e 8192 px por lado.
outside|Keep the rectangle inside the image.|请把黑框限制在图片范围内。|画像の内側を指定してください。|Die Fläche muss im Bild liegen.|El rectángulo debe quedar dentro de la imagen.|O retângulo deve ficar dentro da imagem.
first|Practice on the fictional invoice. Start just above and to the left of the email address. Drag past the last letter, then check the margins.|先用虚构发票练习。从邮箱地址左上方起笔，拖过最后一个字母，再检查边缘。|架空の請求書で試します。メールアドレスの左上から末尾を少し越えるまでドラッグし、端が見えていないか確認します。|Üben Sie mit der Musterrechnung. Ziehen Sie von links oberhalb der E-Mail-Adresse bis hinter den letzten Buchstaben. Prüfen Sie die Ränder.|Practica con la factura ficticia. Empieza arriba a la izquierda del correo y arrastra hasta pasar la última letra. Revisa los márgenes.|Pratique com a fatura fictícia. Comece acima e à esquerda do e-mail e arraste até passar da última letra. Confira as margens.
second|Add a second box over the invoice number. Undo removes only the latest box. Check tabs, sidebars and notifications separately. There is no automatic detection.|再遮盖发票编号。撤销只移除最后一个黑框。工具不会自动识别内容，请另外检查标签栏、侧栏和通知。|請求書番号にも黒い四角を追加します。取り消しは直前の 1 件にだけ効きます。自動検出はないので、タブ、サイドバー、通知も確認してください。|Schwärzen Sie auch die Rechnungsnummer. Rückgängig entfernt nur die letzte Fläche. Prüfen Sie Tabs, Seitenleisten und Benachrichtigungen selbst. Es gibt keine automatische Erkennung.|Cubre también el número de factura. Deshacer quita solo el último recuadro. Revisa las pestañas, la barra lateral y las notificaciones. La detección es manual.|Cubra também o número da fatura. Desfazer remove só o último retângulo. Confira abas, barras laterais e notificações. A seleção é manual.
third|Open redacted.png at full size before sharing. The downloaded PNG contains the painted pixels. The original file on your device stays unchanged. Loading another image replaces this draft.|分享前按原尺寸打开 redacted.png，检查黑框和周边。PNG 保存的是覆盖后的像素。设备上的原图不变，载入另一张图会替换当前草稿。|共有前に redacted.png を原寸で開きます。PNG には塗りつぶした画素が保存され、端末上の原本は変わりません。別の画像を開くと編集中の内容は消えます。|Prüfen Sie redacted.png vor dem Teilen in Originalgröße. Die PNG-Datei enthält die übermalten Pixel. Das Original bleibt unverändert. Ein neues Bild ersetzt den Entwurf.|Abre redacted.png a tamaño real antes de compartirlo. El PNG contiene los píxeles pintados. El original sigue intacto. Abrir otra imagen reemplaza el borrador.|Confira redacted.png no tamanho original antes de compartilhar. O PNG contém os pixels pintados. O arquivo original permanece intacto. Abrir outra imagem substitui o rascunho.
`)

export function canvasBody(lang, l, m, h) {
  const r = redact[lang]
  return `<section class="redactor" data-redactor data-count="${r.count}" data-error="${h(r.error)}" data-outside="${h(r.outside)}">
    <div class="actions" hidden data-interactive>
      <label>${r.choose} <input type="file" accept="image/jpeg,image/png"></label>
      <button data-example class="button">${l.sample}</button>
      <button data-undo class="button" disabled>${r.undo}</button>
    </div>
    <noscript>${l.noscript}</noscript>
    <p>${r.drag}</p>
    <canvas width="920" height="360" aria-label="${r.title}" hidden></canvas>
    <details hidden data-interactive><summary>${r.coords}</summary><div class="actions">
    ${['X','Y',r.width,r.height].map((text,i)=>`<label>${text}<input type="number" min="${i<2?0:1}" value="${[300,156,470,57][i]}"></label>`).join('')}
    <button class="button" data-add>${r.add}</button></div></details>
    <div class="actions" data-interactive hidden><button class="button primary" data-save disabled>${m.download} PNG</button>
    <span role="status"></span></div>
    <p class="hint">${l.private}</p>
  </section>`
}
