import SunAA from './09-AA'
type PropType = {
  getAMoney: (m: number) => void
}
export default function SonA(props: PropType) {
  const { getAMoney } = props
  const money = 1000
  return (
    <div>
      <h1>SonA</h1>
      <p>我有{money}元</p>
      <button
        onClick={() => {
          getAMoney(money)
        }}
      >
        将钱给B
      </button>
      <hr />
      <SunAA />
    </div>
  )
}
