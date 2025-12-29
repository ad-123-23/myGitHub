// 1.安装styled-components：npm i styled-components
// 2.导入styled-components库
import styled, { css } from 'styled-components'

// 3.使用styled-components库
// const Button1 = styled.button`
//   background: transparent;
//   border-radius: 3px;
//   border: 2px solid #bf4f74;
//   color: #bf4f74;
//   margin: 0 1em;
//   padding: 0.25em 1em;
// `
const Button = styled.button<{ $primary?: boolean }>`
  background: transparent;
  border-radius: 3px;
  border: 2px solid #bf4f74;
  color: '#BF4F74';
  margin: 0 1em;
  padding: 0.25em 1em;

  ${(props) =>
    props.$primary &&
    css`
      background: #bf4f74;
      color: white;
    `};
`
export default function StyledComponentsDemo() {
  return (
    <div>
      <h1>样式组件演示</h1>
      <Button>默认按钮</Button>
      <Button $primary>主要按钮</Button>
    </div>
  )
}
