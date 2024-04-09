
type ModelNames = "TextUnit" | "Document" //TODO: mode models
interface FieldType {
  type: "text" | "number" | 'date' //TODO: more types
  multiple?: true
}

interface DataSetSpecifications {
  slug: string,
  models: Record<ModelNames, Record<string, FieldType>>
}


