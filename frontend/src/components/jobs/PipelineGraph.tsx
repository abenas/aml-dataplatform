import { Database, Cpu, Plus } from 'lucide-react'
import type { SparkJob } from '../../schemas/job.schema'
import type { Dataset } from '../../schemas/dataset.schema'

function Arrow() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-px h-5 bg-slate-700" />
      <div
        style={{ width: 0, height: 0, borderLeft: '5px solid transparent', borderRight: '5px solid transparent', borderTop: '6px solid #475569' }}
      />
    </div>
  )
}

interface Props {
  projectName: string
  jobs: SparkJob[]
  datasets: Dataset[]
}

export function PipelineGraph({ projectName, jobs, datasets }: Props) {
  const allDatasetIds = [...new Set(jobs.flatMap((j) => j.selectedDatasetIds))]
  const usedDatasets = datasets.filter((d) => allDatasetIds.includes(d.id))

  return (
    <div className="flex flex-col items-center py-6 px-4 min-h-full gap-0">
      <p className="text-xs text-slate-500 font-medium mb-5 self-start truncate max-w-full">
        {projectName}
      </p>

      {usedDatasets.length > 0 && (
        <>
          <div className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2.5">
            <div className="flex items-center gap-1.5 mb-2">
              <Database size={12} className="text-blue-400" />
              <span className="text-xs font-medium text-slate-400">Input Datasets</span>
            </div>
            <div className="flex flex-col gap-1">
              {usedDatasets.map((d) => (
                <span key={d.id} className="text-xs font-mono text-blue-300 truncate">{d.name}</span>
              ))}
            </div>
          </div>
          <Arrow />
        </>
      )}

      {jobs.map((job, i) => (
        <div key={job.id} className="w-full flex flex-col items-center gap-0">
          <div className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2.5">
            <div className="flex items-center gap-1.5 mb-0.5">
              <Cpu size={11} className="text-amber-400 shrink-0" />
              <span className="text-xs text-slate-500">Job {i + 1}</span>
            </div>
            <div className="text-sm font-medium text-white truncate">{job.name}</div>
            {job.description && (
              <div className="text-xs text-slate-500 mt-0.5 line-clamp-2">{job.description}</div>
            )}
            {job.selectedDatasetIds.length > 0 && (
              <div className="mt-1.5 flex flex-wrap gap-1">
                {datasets
                  .filter((d) => job.selectedDatasetIds.includes(d.id))
                  .map((d) => (
                    <span key={d.id} className="text-xs font-mono text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">
                      {d.name}
                    </span>
                  ))}
              </div>
            )}
          </div>
          <Arrow />
        </div>
      ))}

      <div className="w-full border-2 border-dashed border-blue-600/50 rounded-xl px-3 py-3 bg-blue-950/20">
        <div className="flex items-center gap-1.5">
          <Plus size={12} className="text-blue-400" />
          <span className="text-xs text-blue-400 font-medium">New Job</span>
        </div>
        <div className="text-xs text-slate-600 mt-0.5">Fill in the form →</div>
      </div>
    </div>
  )
}
