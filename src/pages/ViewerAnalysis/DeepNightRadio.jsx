import PageHeader from '../../components/PageHeader'
import GoldRule from '../../components/GoldRule'

export default function DeepNightRadio() {
  return (
    <div className="page">
      <PageHeader
        title="深夜复盘电台"
        subtitle="离线伴侣 / 下播后一小时"
      />
      <GoldRule />
      <p className="body-copy">录音、语音识别与 AI 复盘将在后续步骤接入。</p>
    </div>
  )
}
