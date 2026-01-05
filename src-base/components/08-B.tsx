type PropType = {
  money: number
}
export default function SonB(props: PropType) {
  const { money } = props
  return (
    <div>
      <h1>SonB</h1>
      <p>B向A借了{money}元</p>
    </div>
  )
}
