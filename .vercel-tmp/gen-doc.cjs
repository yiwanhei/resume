const docx = require("docx");
const fs = require("fs");

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  HeadingLevel, AlignmentType, BorderStyle, WidthType, TableLayoutType,
  ShadingType, PageBreak
} = docx;

async function main() {
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Microsoft YaHei",
            size: 22,
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 },
          },
        },
        children: [
          // ====== 标题 ======
          new Paragraph({
            text: "个人简历 · 在线展示系统",
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Vue 3 + Vite 前端项目  版本 1.0",
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            style: "Subtitle",
          }),

          // ====== 一、项目简介 ======
          heading("一、项目简介"),
          paragraph(
            "本系统是一款基于 Vue 3 开发的现代化个人简历在线展示页面。以 A4 纸张风格的卡片式布局呈现个人信息、技能特长、项目经历、荣誉奖项等内容，并支持实时编辑修改与打印输出。"
          ),

          // ====== 二、使用技术 ======
          heading("二、使用技术"),
          createTable([
            ["前端框架", "Vue 3.5（Composition API + <script setup>）"],
            ["构建工具", "Vite 8.0"],
            ["状态管理", "Pinia 3.0"],
            ["HTTP 请求", "Axios"],
            ["开发语言", "JavaScript（ES Module）"],
            ["样式方案", "CSS3（Flexbox、响应式、打印样式）"],
            ["开发工具", "Vue DevTools 插件"],
            ["部署平台", "Vercel（在线托管）"],
          ]),

          // ====== 三、页面功能 ======
          heading("三、页面功能"),
          bullet("个人信息展示 — 姓名、照片、联系方式、教育背景等侧边栏展示"),
          bullet("技能进度条 — 按精通程度以 1-5 级进度条可视化展示"),
          bullet("经历展开/收起 — 教育与项目经历点击切换详情显示"),
          bullet("荣誉奖项 — 列表展示奖项名称与说明"),
          bullet("自我评价 — 文字展示区"),
          bullet("实时编辑面板 — 右侧滑出面板，支持修改全部内容"),
          bullet("暗色主题切换 — 一键切换亮色/暗色模式"),
          bullet("A4 打印适配 — 打印时自动应用 A4 纸张尺寸样式"),
          bullet("响应式布局 — 小屏设备自动适配纵向排列"),

          // ====== 四、运行步骤 ======
          heading("四、运行步骤"),
          subheading("1. 安装依赖"),
          codeBlock("npm install"),
          subheading("2. 启动开发服务器"),
          codeBlock("npm run dev"),
          subheading("3. 打包构建"),
          codeBlock("npm run build"),
          subheading("4. 本地预览构建结果"),
          codeBlock("npm run preview"),

          // ====== 五、在线部署 ======
          heading("五、在线部署"),
          paragraph("本项目已部署至 Vercel 平台，可通过以下链接在线访问："),
          linkLine("https://resume-resume6.vercel.app"),
          blankLine(),
          createTable([
            ["部署平台", "Vercel"],
            ["访问地址", "resume-resume6.vercel.app"],
            ["所属团队", "resume6（yiwan's projects）"],
            ["部署账户", "yiwanhei"],
            ["部署方式", "Vercel CLI 命令行部署"],
            ["自动更新", "关联 GitHub 仓库后，推送代码自动重新部署"],
          ]),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync("项目介绍文档.docx", buffer);
  console.log("项目介绍文档.docx 生成成功！");
}

function heading(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 240, after: 120 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 6, color: "1a2d4a" },
    },
  });
}

function subheading(text) {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 160, after: 80 },
  });
}

function paragraph(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22 })],
    spacing: { after: 80 },
    indent: { firstLine: 440 },
  });
}

function bullet(text) {
  return new Paragraph({
    children: [new TextRun({ text, size: 22 })],
    spacing: { after: 40 },
    bullet: { level: 0 },
  });
}

function codeBlock(text) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        font: "Consolas",
        size: 20,
        bold: true,
      }),
    ],
    spacing: { before: 40, after: 80 },
    shading: { type: ShadingType.CLEAR, fill: "F5F5F5" },
    indent: { left: 440 },
  });
}

function linkLine(text) {
  return new Paragraph({
    children: [
      new TextRun({
        text,
        font: "Consolas",
        size: 21,
        color: "1a73e8",
        bold: true,
        underline: { type: docx.UnderlineType.SINGLE },
      }),
    ],
    spacing: { after: 60 },
    indent: { left: 440 },
  });
}

function blankLine() {
  return new Paragraph({ spacing: { after: 40 } });
}

function createTable(rows) {
  const tableRows = rows.map(
    ([key, val]) =>
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                children: [new TextRun({ text: key, bold: true, size: 21 })],
                alignment: AlignmentType.CENTER,
              }),
            ],
            width: { size: 2600, type: WidthType.DXA },
            shading: { type: ShadingType.CLEAR, fill: "F0F4FA" },
          }),
          new TableCell({
            children: [
              new Paragraph({
                children: [new TextRun({ text: val, size: 21 })],
              }),
            ],
            width: { size: 9200, type: WidthType.DXA },
          }),
        ],
      })
  );

  return new Table({
    rows: tableRows,
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
  });
}

main().catch(console.error);
