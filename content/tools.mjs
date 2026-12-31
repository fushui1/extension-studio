import { tools } from '../assets/workbench.mjs'

export const slugs = {
  tablattice:'tsv-to-csv',
  guiderivet:'sop-template-generator',
  fieldstencil:'test-email-generator',
}
export const toolPath = (product, zh = false) => product.id + '/' + slugs[product.id] + '/' + (zh ? 'zh-hans/' : '')

export function toolContent(id, zh) {
  const t = (en, cn) => zh ? cn : en
  if (id === 'tablattice') return {
    title:t('TSV to CSV converter', 'TSV 转 CSV 在线工具'),
    meta:t('Free TSV to CSV Converter for Pasted Tables', 'TSV 转 CSV 在线工具，表格去重并保留前导零'),
    description:t('Paste tab-separated cells from Excel or Google Sheets. Check column counts, remove duplicate rows and download a UTF-8 CSV directly in your browser.',
      '从 Excel 或 Google 表格复制多列数据，检查列数、去掉重复行，生成带 UTF-8 BOM 的 CSV。可处理单元格内的逗号、双引号和换行。'),
    source:t('Tab-separated cells', '粘贴表格数据'),
    result:t('CSV preview', 'CSV 预览'),
    fields:[
      {name:'table', type:'textarea', rows:8, label:t('Paste two or more columns', '请粘贴两列或更多列'),
        value:t('SKU\tItem\tPrice\n000941\tMouse, black\t35.00\n000942\tMonitor 27"\t89.00\n000942\tMonitor 27"\t89.00',
          '货号\t品名\t价格\n000941\t鼠标, 黑色\t35.00\n000942\t显示器 27"\t89.00\n000942\t显示器 27"\t89.00')},
      {name:'unique', type:'checkbox', value:false, label:t('Remove identical rows', '删除完全相同的行')},
    ],
    hint:t('The first row counts toward the total. Use tabs between cells and keep the same number of columns in each row.',
      '行数包含首行。列之间用制表符分隔，每行列数应一致。'),
    example:t('Check the two monitor rows', '用重复的显示器记录检查结果'),
    check:t('Turn on Remove identical rows. The sample shrinks from four rows to three, including the header. Change the price of the last monitor to 90.00 and both records stay. The comma in “Mouse, black” belongs to a single cell.',
      '勾选「删除完全相同的行」，示例从四行变为三行，包含表头。把最后一行的价格改成 90.00，两条显示器记录都会保留。鼠标名称里的英文逗号仍在同一个单元格内。'),
    questions:[
      [t('Why does Excel show 941 instead of 000941?', '为什么打开后 000941 变成了 941？'),
       t('Search for 000941 in the CSV preview. If all six digits are there, import the CSV and set the SKU column type to Text before loading. If the pasted value already reads 941, copy the original identifier again.',
         '先在预览中查找 000941。六位数字都在时，请用 Excel 的文本或 CSV 导入功能，将货号列设为「文本」后再加载。如果粘贴时只剩 941，请重新从原始数据复制。')],
      [t('How are quotes, newlines and formulas handled?', '双引号、换行和公式如何处理？'),
       t('Wrap a multiline cell in double quotes and double any quotes inside it. The converter adds an apostrophe to formula-like values, such as =1+2, and reports how many it changed. Plain signed decimal numbers stay numeric. Check the preview before importing untrusted data.',
         '含换行的单元格请用双引号包裹，内部的双引号写两次。对于 =1+2 等疑似公式的值，工具会在前面加单引号并提示数量。带正负号的普通十进制数保持原样。导入外部数据前请检查预览。')],
      [t('Can I convert an entire file?', '可以一次转换多大的表格？'),
       t('Paste up to 500,000 characters at once. For a larger sheet, copy smaller blocks and keep the header in the first block only. A row with a different column count stops conversion until you fix it.',
        '单次可粘贴 50 万字符。较大的表格请分段复制，只在第一段保留表头。工具会指出列数不一致的行，修正后即可继续。')],
    ],
    pitch:t('Need the links behind a web table?', '想提取网页表格里隐藏的链接？'),
    benefit:t('Tablattice reads the original page in Chrome or Edge. Add a URL column beside the product name and export up to 150 rows at a time for free.',
      '用 Tablattice 在 Chrome 或 Edge 中直接选择网页表格，给产品名加上对应的网址列。免费版每次可导出最多 150 行。'),
  }
  if (id === 'guiderivet') return {
    title:t('SOP template generator', 'SOP 模板生成器'),
    meta:t('Free SOP Template Generator for Markdown Checklists', '免费 SOP 模板生成器，导出 Markdown 操作清单'),
    description:t('Turn a list of steps into a standard operating procedure. Add an owner, a success check and a stop condition. Copy or download the Markdown checklist.',
      '输入任务和操作步骤，补充负责人、验收标准和异常处理规则，直接生成可复制、下载的 Markdown 标准操作流程或勾选清单。'),
    source:t('Your procedure', '编写流程'),
    result:t('Markdown preview', 'Markdown 预览'),
    fields:[
      { name:'title', label:t('Task', '任务'), value:t('Review an invoice', '核对发票金额') },
      { name:'owner', label:t('Owner', '负责人'), value:t('Billing team', '财务组') },
      { name:'steps', type:'textarea', rows:4, label:t('Steps, one per line', '操作步骤，每行一步'),
        value:t('Find Union Parts Ltd.\nCompare the amount with $320.00.\nIf it matches, select Review Amount.',
          '找到 Union Parts Ltd 这一行。\n核对金额是否为 320.00 美元。\n金额一致时，点击 Review Amount。') },
      { name:'result', label:t('Expected result', '验收标准'), value:t('The button reads Reviewed.', '按钮变为 Reviewed。') },
      { name:'exception', label:t('When to stop', '异常处理'), value:t('If the amount differs, flag it for the billing lead.', '金额不一致时停止操作，联系财务主管。') },
      { name:'checklist', type:'checkbox', label:t('Use checkboxes instead of numbers', '使用勾选框代替编号'), value:true },
    ],
    hint:t('Each nonempty line becomes one step. Leave optional fields blank to omit them.', '每个非空行对应一个步骤。留空的选填项会自动省略。'),
    example:t('Test your SOP with a second reader', '把流程交给同事试一次'),
    check:t('Give a teammate the sample instructions. Ask what to do if the amount is $302.00. They should stop before selecting Review Amount. For $320.00, they should be able to point to Reviewed as evidence of completion.',
      '请同事按示例操作。如果看到的是 302.00 美元，应该在点击 Review Amount 前停下。如果金额为 320.00 美元，同事应该能指出 Reviewed 是完成标志。'),
    questions:[
      [t('When should I use a checklist?', '什么时候用勾选清单？'),
       t('Use checkboxes when a person needs to track progress during each run. Use numbered steps when the order matters and a teammate might refer to a specific step during review.',
         '需要逐项跟进时用勾选清单。步骤有顺序，或复核时要指明具体某一步时，用编号更方便。')],
      [t('Can I start from existing notes?', '能粘贴已有的编号步骤吗？'),
       t('Paste plain text with one action per line. Common leading bullets and numbers followed by a space are removed before the steps are formatted. Check the preview for any missing line breaks.',
         '可以，每行写一个动作。工具会清除常见的行首项目符号和带空格的编号，再按所选格式生成步骤。请检查预览中是否有步骤连在一起。')],
      [t('Where can I use the Markdown file?', '下载后怎么编辑？'),
       t('Open procedure.md in a text editor or import it into a Markdown workspace. The file contains your written instructions. Add screenshots separately and check them for private details before sharing.',
         '可以在文本编辑器中打开 procedure.md，或导入支持 Markdown 的知识库。文件包含文字说明。截图请另行添加，并在分享前检查是否含有隐私信息。')],
    ],
    pitch:t('Want a screenshot for each step?', '还需要给每一步配图？'),
    benefit:t('Record clicks in Chrome or Edge with GuideRivet. Cover sensitive details and export an illustrated guide. The free plan supports up to 10 steps per guide.',
      '用 GuideRivet 在 Chrome 或 Edge 中记录点击和截图，遮盖敏感区域后导出图文教程。免费版每份指南最多包含 10 步。'),
  }
  if (id !== 'fieldstencil') throw Error('Unknown tool')
  return {
    title:t('Test email generator', '测试邮箱地址生成器'),
    meta:t('Test Email Generator for QA | Bulk Addresses & CSV', '批量生成测试邮箱地址和确认邮箱用例，导出 CSV'),
    description:t('Generate up to 1,000 sample email addresses for form testing. Download a plain list or a CSV with matching, mismatched and blank confirmation fields.',
      '一次生成最多 1000 个虚构的测试邮箱地址。可导出纯文本列表，或生成包含确认邮箱一致、不一致和留空三种用例的 CSV。'),
    source:t('Test settings', '测试设置'),
    result:t('Generated data', '生成结果'),
    fields:[
      {name:'prefix', label:t('Address prefix', '地址前缀'), value:'checkout'},
      {name:'count', type:'number', label:t('Quantity (1–1,000)', '数量（1–1000）'), min:1, max:1000, value:'3'},
      {name:'start', type:'number', label:t('First ID', '起始编号'), min:1, max:999999, value:'1'},
      {name:'mode', type:'select', label:t('Output', '输出方式'), value:'mixed', options:[
        ['mixed', t('CSV · Cycle through all three cases', 'CSV · 三种用例循环出现')],
        ['match', t('CSV · Matching emails', 'CSV · 两次邮箱一致')],
        ['mismatch', t('CSV · Mismatched emails', 'CSV · 两次邮箱不同')],
        ['empty', t('CSV · Blank confirmation', 'CSV · 确认邮箱为空')],
        ['list', t('Text · One address per line', '纯文本 · 每行一个地址')],
      ]},
    ],
    hint:t('Use fictional values in a test environment. Addresses end in @example.test and have no inbox.', '仅在测试环境中使用虚构数据。所有地址均以 @example.test 结尾，无法收信。'),
    example:t('Check the three confirmation cases', '核对三个确认邮箱用例'),
    check:t('With the sample settings, checkout-001 matches its confirmation. The next row adds -other before the @ sign in the second address. The third leaves confirmation empty. On a form that requires a match, only the first pair should pass the confirmation check.',
      '默认示例里，checkout-001 的两次输入相同，第二行的确认地址在 @ 前多了 -other，第三行的确认地址留空。如果表单要求两次输入一致且必填，只有第一对应该通过这项校验。'),
    questions:[
      [t('Can I receive verification emails?', '可以接收验证码吗？'),
       t('These addresses are fictional. Use them to check form behavior and CSV imports. For a delivery test, use an inbox or mail testing service you control.',
         '这些地址是虚构的，适合检查表单行为和 CSV 导入。测试邮件送达时，请使用自己控制的收件箱或邮件测试服务。')],
      [t('How do I avoid repeating addresses across batches?', '怎样避免两批数据重复？'),
       t('With a first ID of 1 and a quantity of 100, the last address ends in -100@example.test. Start the next batch at 101. Reusing the same settings reproduces a failed test exactly.',
         '从编号 1 开始生成 100 条，最后一条以 -100@example.test 结尾。下一批的起始编号填 101。需要复现问题时，可以用相同的设置再次生成同一批数据。')],
      [t('What do the CSV columns mean?', 'CSV 里的三列分别是什么？'),
       t('Map email to the original field and confirm_email to the repeat field. Keep case as a label for your test runner. The three labels are match, mismatch and empty. This page never submits a form.',
         'email 对应邮箱，confirm_email 对应确认邮箱。case 用来标记用例，match、mismatch 和 empty 分别表示一致、不一致和留空。此页不会提交表单。')],
    ],
    pitch:t('Testing the same form repeatedly?', '需要反复填写同一张表单？'),
    benefit:t('FieldStencil fills selected fields on the page in Chrome or Edge. Keep manual entries, undo a fill and reuse up to two profiles and 20 rules in total for free.',
      '用 FieldStencil 在 Chrome 或 Edge 中按规则填充指定字段，保留手动输入，还能撤销填充。免费版提供两份配置，合计最多 20 条规则。'),
  }
}

function fieldMarkup(field, h) {
  const {name,type='text',value,label,options,rows,min,max} = field
  const attrs = `name="${name}" autocomplete="off" spellcheck="false"`
  const text = h(label)
  if (type === 'checkbox') return `<label class="toggle"><input ${attrs} type="checkbox"${value ? ' checked' : ''}>${text}</label>`
  let widget
  if (type === 'textarea') widget = `<textarea ${attrs} rows="${rows}">${h(value)}</textarea>`
  else if (type === 'select') widget = `<select ${attrs}>${options.map(([key,option]) =>
    `<option value="${key}"${key === value ? ' selected' : ''}>${h(option)}</option>`).join('')}</select>`
  else widget = `<input type="${type}" ${attrs} value="${h(value)}"${type === 'number' ? ` min="${min}" max="${max}"` : ''}>`
  return `<label>${text}${widget}</label>`
}

export function toolBody(product, content, zh, {h,href,icon,questions,storeActions}) {
  const t = (en,cn) => zh ? cn : en
  const example = tools[product.id](Object.fromEntries(content.fields.map(f=>[f.name,f.value])),zh)
  return `<div class="wrap workshop ${product.theme}">
  <div class="tool-intro">
    <div class="tool-crumb">
      <a href="${href(product.id+'/')}">${icon(product)}${product.name}</a>
      <a href="${href(toolPath(product,!zh))}" hreflang="${t('zh-Hans','en')}" lang="${t('zh-Hans','en')}">${t('简体中文','English')}</a>
    </div>
    <h1>${h(content.title)}</h1>
    <p>${h(content.description)}</p>
  </div>
  <section class="workbench" data-tool="${product.id}">
    <div class="pane">
      <div class="tool-row"><h2>${h(content.source)}</h2>
        <div data-interactive hidden><button type="button" data-reset="example">${t('Load example','载入示例')}</button>
          <button type="button" data-reset="clear">${t('Clear','清空')}</button></div>
      </div>
      <fieldset disabled aria-label="${h(content.source)}">${content.fields.map(f=>fieldMarkup(f,h)).join('')}</fieldset>
      <p class="hint">${h(content.hint)}</p>
    </div>
    <div class="pane result">
      <h2 id="preview">${h(content.result)}</h2>
      <textarea id="output" readonly aria-labelledby="preview" spellcheck="false" rows="9">${h(example.text.replaceAll('\r\n','\n'))}</textarea>
      <p id="summary" role="status">${h(example.summary)}</p>
      <div class="actions" data-interactive hidden>
        <button class="button primary" id="download" type="button">${t('Download','下载') + ' ' + example.file.split('.').at(-1).toUpperCase()}</button>
        <button class="button" id="copy" type="button">${t('Copy','复制')}</button>
        <span id="feedback" role="status"></span>
      </div>
      <noscript>${t('Enable JavaScript to edit this example. You can still select and copy the text above.', '开启 JavaScript 即可编辑示例。也可以直接选择并复制上方文字。')}</noscript>
      <p class="hint">${t('Free to use. Your input stays in this tab. Save your result before you leave.', '免费使用。输入仅在本页处理，离开前请保存结果。')}</p>
    </div>
  </section>
  <section class="tool-cta">
    ${icon(product)}
    <div><h2>${h(content.pitch)}</h2><p>${h(content.benefit)}</p>
    <a href="${href(product.id+'/')}">${t('Explore ','了解 ')}${product.name} →</a></div>
    ${storeActions(product,false,zh)}
  </section>
  <div class="narrow article">
    <section><h2>${h(content.example)}</h2><p>${h(content.check)}</p>
      <p><a href="${href(product.id+'/guide/')}">${t(product.guideTitle,'查看 '+product.name+' 英文实操教程')} →</a></p>
    </section>
    <section><h2>${t('Common questions','常见问题')}</h2>${questions(content.questions)}</section>
  </div>
  </div>`
}
