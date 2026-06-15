"use client";

import { Download, FileUp, Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import {
  parseTravelStateJson,
  stringifyTravelState,
} from "@/lib/importExport";
import type { TravelState } from "@/types";

type ImportExportPanelProps = {
  visitedCountryCodes: string[];
  onImport: (state: TravelState) => void;
  onClear: () => void;
};

export function ImportExportPanel({
  visitedCountryCodes,
  onImport,
  onClear,
}: ImportExportPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string>("");

  const handleExport = () => {
    const blob = new Blob([stringifyTravelState(visitedCountryCodes)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "travel-map-state.json";
    link.click();
    URL.revokeObjectURL(url);
    setMessage("已导出 JSON。");
  };

  const handleImport = async (file: File | undefined) => {
    if (!file) return;

    try {
      const text = await file.text();
      onImport(parseTravelStateJson(text));
      setMessage("导入成功。");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "导入失败。");
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleClear = () => {
    if (!window.confirm("确定清空所有已去过记录吗？")) return;
    onClear();
    setMessage("已清空。");
  };

  return (
    <section className="space-y-2 rounded-xl border border-line bg-white/65 p-3">
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-white px-2 py-2 text-xs font-medium transition hover:border-accent hover:text-accent"
        >
          <Download className="h-3.5 w-3.5" />
          导出
        </button>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-white px-2 py-2 text-xs font-medium transition hover:border-accent hover:text-accent"
        >
          <FileUp className="h-3.5 w-3.5" />
          导入
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-line bg-white px-2 py-2 text-xs font-medium text-red-700 transition hover:border-red-300 hover:bg-red-50"
        >
          <Trash2 className="h-3.5 w-3.5" />
          清空
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(event) => void handleImport(event.target.files?.[0])}
      />
      {message ? <p className="text-xs text-muted">{message}</p> : null}
    </section>
  );
}
