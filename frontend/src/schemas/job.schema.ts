import { z } from 'zod'

export const SparkJobDraftSchema = z.object({
  name: z.string().min(1),
  description: z.string(),
  pythonCode: z.string(),
  selectedDatasetIds: z.array(z.string()),
  selectedRuleIds: z.array(z.string()),
})

export const SparkJobSchema = SparkJobDraftSchema.extend({
  id: z.string().uuid(),
  projectId: z.string(),
  createdAt: z.string().datetime(),
})

export type SparkJobDraft = z.infer<typeof SparkJobDraftSchema>
export type SparkJob = z.infer<typeof SparkJobSchema>

export const PYTHON_CODE_TEMPLATE = `from pyspark.sql import SparkSession
from pyspark.sql import functions as F

spark = SparkSession.builder \\
    .appName("aml-job") \\
    .getOrCreate()

# --- Load inputs ---
# df = spark.read.parquet("s3://aml-datalake/raw/transactions/")

# --- Transform ---

# --- Write output ---
# df.write.mode("overwrite").parquet("s3://aml-datalake/output/")
`
