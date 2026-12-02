import { LocalizedText } from "@/components/LocalizedText";

export function PatentInventors({ names }: { names: string[] }) {
  return (
    <p className="mt-2 text-sm leading-7 text-slate-600" data-inventors>
      <LocalizedText text={{ zh: "发明人：", en: "Inventors: " }} />
      {names.map((name, index) => (
        <span key={`${name}-${index}`}>
          {index > 0 ? "、" : ""}
          <span className={name === "周琦骁" ? "font-semibold text-slate-800" : undefined}>{name}</span>
          {name === "李铁风" || name === "陈家旺" ? <sup title="导师 / Advisor">*</sup> : null}
        </span>
      ))}
      <span className="ml-3 whitespace-nowrap text-xs text-slate-500"><LocalizedText text={{ zh: "* 导师", en: "* Advisor" }} /></span>
    </p>
  );
}
