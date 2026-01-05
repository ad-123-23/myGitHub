import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import postcssImport from 'postcss-import'
// import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'
import postCssPxToRem from 'postcss-pxtorem'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
  css: {
    postcss: {
      plugins: [
        postcssImport(),
        autoprefixer(),
        postCssPxToRem({
          //rem 相对单元，相对于根元素的字体大小，html的font-size为37.5px，1rem = 37.5px
          // 750px设计稿，rootValue：75px,1rem = 75px
          rootValue: 37.5, //根据设计稿宽度计算，这里假设设计稿宽度为375px，rootValue:37.5px;1rem =37.5px
          propList: ['*'], // 需要转换的属性，*表示所有属性
          selectorBlackList: [], //忽略的选择器
          replace: true,
          mediaQuery: false,
          minPixelValue: 0,
          exclude: /node_modules/i //忽略包文件转换rem
        })
      ]
    }
  }
})
