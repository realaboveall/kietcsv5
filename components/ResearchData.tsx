"use client";

import { useEffect, useMemo, useRef } from "react";
import Chart from "chart.js/auto";
import { motion } from "framer-motion";

type ResearchOutputRow = {
  session: string;
  journals: number;
  conferences: number;
  patents: number;
};

type IndexingRow = {
  session: string;
  journals: number;
  sci: number;
  scopus: number;
};

type ResearchDataProps = {
  title?: string;
  outputData?: ResearchOutputRow[];
  indexingData?: IndexingRow[];
};

const defaultOutputData: ResearchOutputRow[] = [
  { session: "2025-26", journals: 13, conferences: 25, patents: 30 },
  { session: "2024-25", journals: 13, conferences: 10, patents: 67 },
  { session: "2023-24", journals: 14, conferences: 26, patents: 95 },
];

const defaultIndexingData: IndexingRow[] = [
  { session: "2025-26", journals: 13, sci: 10, scopus: 3 },
  { session: "2024-25", journals: 13, sci: 9, scopus: 4 },
  { session: "2023-24", journals: 14, sci: 6, scopus: 8 },
];

export default function ResearchData({
  title = "Research Data",
  outputData = defaultOutputData,
  indexingData = defaultIndexingData,
}: ResearchDataProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sessions = useMemo(
    () => outputData.map((row) => row.session),
    [outputData],
  );
  const journalData = useMemo(
    () => outputData.map((row) => row.journals),
    [outputData],
  );
  const conferenceData = useMemo(
    () => outputData.map((row) => row.conferences),
    [outputData],
  );
  const patentData = useMemo(
    () => outputData.map((row) => row.patents),
    [outputData],
  );

  useEffect(() => {
    if (!canvasRef.current) return;

    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: ["Journals", "Conferences", "Patents"],
        datasets: [
          {
            label: sessions[0] ?? "2025-26",
            data: [
              journalData[0] ?? 0,
              conferenceData[0] ?? 0,
              patentData[0] ?? 0,
            ],
            backgroundColor: "#ea580c", // orange-600
            borderRadius: 6,
            maxBarThickness: 32,
          },
          {
            label: sessions[1] ?? "2024-25",
            data: [
              journalData[1] ?? 0,
              conferenceData[1] ?? 0,
              patentData[1] ?? 0,
            ],
            backgroundColor: "#fb923c", // orange-400
            borderRadius: 6,
            maxBarThickness: 32,
          },
          {
            label: sessions[2] ?? "2023-24",
            data: [
              journalData[2] ?? 0,
              conferenceData[2] ?? 0,
              patentData[2] ?? 0,
            ],
            backgroundColor: "#fed7aa", // orange-200
            borderRadius: 6,
            maxBarThickness: 32,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
            duration: 1500,
            easing: 'easeOutQuart'
        },
        plugins: {
          legend: {
            position: "top",
            labels: {
              color: "#334155",
              boxWidth: 12,
              boxHeight: 12,
              usePointStyle: true,
              pointStyle: "rectRounded",
              font: { size: 13, family: "Inter, sans-serif" },
            },
          },
          tooltip: {
            backgroundColor: "#1f2937",
            titleColor: "#ffffff",
            bodyColor: "#ffffff",
            padding: 12,
            cornerRadius: 8,
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: "#64748b",
              font: { size: 13, family: "Inter, sans-serif" },
            },
            border: { display: false }
          },
          y: {
            beginAtZero: true,
            ticks: {
              color: "#64748b",
              font: { size: 13, family: "Inter, sans-serif" },
              precision: 0,
            },
            grid: {
              color: "#f1f5f9",
            },
            border: { display: false }
          },
        },
      },
    });

    return () => chart.destroy();
  }, [sessions, journalData, conferenceData, patentData]);

  return (
    <section className="py-24 px-4 md:px-8 bg-[#f6f7f8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="flex flex-col items-center text-center space-y-4"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-slate-900">
            {title}
          </h2>
          <div className="h-1.5 w-24 bg-orange-500 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <div className="lg:col-span-5 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="bg-white rounded-[2vw] md:rounded-2xl p-6 md:p-8 shadow-xl shadow-orange-900/5 border border-orange-100/50"
            >
              <h3 className="text-xl font-medium text-orange-900 mb-4 tracking-tight">Research Output</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap min-w-[300px]">
                  <thead>
                    <tr className="border-b border-orange-100/80 text-slate-400">
                      <th className="font-medium pb-4 pr-4">Session</th>
                      <th className="font-medium pb-4 pr-4">Journals</th>
                      <th className="font-medium pb-4 pr-4">Conferences</th>
                      <th className="font-medium pb-4">Patents</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-50">
                    {outputData.map((row) => (
                      <tr key={row.session} className="hover:bg-orange-50/50 transition-colors">
                        <td className="py-4 pr-4 text-slate-800 font-medium">{row.session}</td>
                        <td className="py-4 pr-4 text-slate-600">{row.journals}</td>
                        <td className="py-4 pr-4 text-slate-600">{row.conferences}</td>
                        <td className="py-4 text-slate-600">{row.patents}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="bg-white rounded-[2vw] md:rounded-2xl p-6 md:p-8 shadow-xl shadow-orange-900/5 border border-orange-100/50"
            >
              <h3 className="text-xl font-medium text-orange-900 mb-4 tracking-tight">Journal Indexing</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap min-w-[300px]">
                  <thead>
                    <tr className="border-b border-orange-100/80 text-slate-400">
                      <th className="font-medium pb-4 pr-4">Session</th>
                      <th className="font-medium pb-4 pr-4">Journals</th>
                      <th className="font-medium pb-4 pr-4">SCI</th>
                      <th className="font-medium pb-4">Scopus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-orange-50">
                    {indexingData.map((row) => (
                      <tr key={row.session} className="hover:bg-orange-50/50 transition-colors">
                        <td className="py-4 pr-4 text-slate-800 font-medium">{row.session}</td>
                        <td className="py-4 pr-4 text-slate-600">{row.journals}</td>
                        <td className="py-4 pr-4 text-slate-600">{row.sci}</td>
                        <td className="py-4 text-slate-600">{row.scopus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-7 bg-white rounded-[2vw] md:rounded-2xl p-6 md:p-8 shadow-xl shadow-orange-900/5 border border-orange-100/50 flex flex-col h-full min-h-[450px]"
          >
            <h3 className="text-xl font-medium text-orange-900 mb-6 tracking-tight">Research Trends by Session</h3>
            <div className="relative flex-1 w-full min-h-[350px]">
              <canvas ref={canvasRef} aria-label="Grouped bar chart for research data" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
