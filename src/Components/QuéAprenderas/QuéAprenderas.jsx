import { Typography, Card } from "@material-tailwind/react";

export function QuéAprenderas({ _lessonId, objectives, tags }) {
  return (
    <Card className="mb-6 overflow-hidden rounded-lg border border-slate-200 p-6">
      <Typography variant="h3" color="blue-gray" className="mb-4">
        ¿Qué aprenderás?
      </Typography>
      <Typography color="gray" className="font-normal text-justify mb-4">
        Al finalizar esta lección, serás capaz de:
      </Typography>
      <ul className="list-disc list-inside mb-4 text-gray-700">
        {objectives.map((objective, index) => (
          <li key={index} className="mb-2">
            {objective}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2 mb-4">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium bg-slate-100 text-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </Card>
  );
}