import { WarningIcon } from '@phosphor-icons/react'
import { Button } from '../ui/button'

const FeedCard = () => {
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-yellow-600/60 p-3 text-yellow-100/60">
      <div className="flex items-center gap-2 text-yellow-600">
        <WarningIcon size={20} />
        <h3 className="text-sm font-medium">Anomolous Flow</h3>
      </div>
      <div className="grow">
        <div className="text-xs">
          <p>Protocol: [EVM] Protocol X</p>
          <p>Type: Pending</p>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <p className="text-xs text-yellow-100/60">10m ago</p>

          <Button variant={"outline"}>See Detail</Button>
        </div>
      </div>
    </div>
  )
}

export default FeedCard