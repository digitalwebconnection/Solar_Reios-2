import { useState, useMemo, useRef, useEffect, type JSX } from "react";
import { motion, animate } from "framer-motion";
import jsPDF from "jspdf";
// @ts-ignore
import autoTable from "jspdf-autotable";

/* ---------------- Animated Counter ---------------- */
const AnimatedNumber = ({ value, prefix = "", suffix = "" }: { value: number | string, prefix?: string, suffix?: string }) => {
    const nodeRef = useRef<HTMLSpanElement>(null);
    const numericValue = typeof value === "string" ? parseFloat(value) : value;

    useEffect(() => {
        const node = nodeRef.current;
        if (!node) return;
        const controls = animate(0, numericValue, {
            duration: 0.8,
            ease: "easeOut",
            onUpdate(v) {
                node.textContent = prefix + (v % 1 === 0 ? v.toLocaleString() : v.toFixed(1)) + suffix;
            },
        });
        return () => controls.stop();
    }, [numericValue, prefix, suffix]);

    return <span ref={nodeRef} />;
};

/* ---------------- Main Component ---------------- */
const SolarCalculator = (): JSX.Element => {
    const [bill, setBill] = useState<number>(5000);
    const [roofArea, setRoofArea] = useState<number>(1000);

    const COST_PER_KW = 60000;
    const UNITS_PER_KW_MONTHLY = 120;
    const AVG_TARIFF = 8;

    const results = useMemo(() => {
        const requiredByEnergy = bill / AVG_TARIFF / UNITS_PER_KW_MONTHLY;
        const maxByRoof = roofArea / 100;
        const recommendedKW = Math.min(requiredByEnergy, maxByRoof);
        const monthlySavings = recommendedKW * UNITS_PER_KW_MONTHLY * AVG_TARIFF;
        const systemCost = recommendedKW * COST_PER_KW;

        return {
            kw: recommendedKW.toFixed(1),
            monthly: Math.round(monthlySavings),
            yearly: Math.round(monthlySavings * 12),
            cost: Math.round(systemCost),
            payback: (systemCost / (monthlySavings * 12)).toFixed(1),
            trees: Math.floor(recommendedKW * 45),
        };
    }, [bill, roofArea]);

    const downloadPDF = () => {
        const doc = new jsPDF("p", "mm", "a4");
        doc.setFillColor(24, 84, 161);
        doc.rect(0, 0, 210, 25, "F");
        doc.setTextColor(255, 255, 255);
        doc.text("Solar Savings Report", 15, 16);
        autoTable(doc, {
            startY: 60,
            head: [["Details", "Value"]],
            body: [
                ["System Size", `${results.kw} kWp`],
                ["Total Cost", `Rs. ${results.cost.toLocaleString()}`],
                ["Monthly Savings", `Rs. ${results.monthly.toLocaleString()}`],
                ["Payback", `${results.payback} Years`],
                ["Trees Saved", `${results.trees}`],
            ],
            headStyles: { fillColor: [24, 84, 161] },
        });
        doc.save("Solar_Savings.pdf");
    };

    return (
        <section className="py-14 px-0 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-blue-50 via-white to-slate-50 overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="max-w-7xl mx-auto"
            >
                <div className="text-center mb-20">
                    <motion.h2
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight"
                    >
                        Solar ROI <span className="text-[#1854a1] inline-block">Calculator</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-slate-500 mt-4 text-lg"
                    >
                        Empowering your home with clean energy and smart savings.
                    </motion.p>
                </div>

                <div className="grid lg:grid-cols-12 gap-12">
                    {/* LEFT PANEL */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="lg:col-span-5 bg-white p-10 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-100"
                    >
                        <div className="space-y-12">
                            {/* Sliders with motion wrapper */}
                            {[
                                { label: "Monthly Bill", val: bill, set: setBill, min: 1000, max: 50000, step: 500, unit: "₹" },
                                { label: "Roof Area", val: roofArea, set: setRoofArea, min: 100, max: 5000, step: 50, unit: "sq.ft" }
                            ].map((input, i) => (
                                <div key={i}>
                                    <div className="flex justify-between mb-4 items-end">
                                        <label className="text-slate-500 font-bold uppercase text-xs tracking-widest">{input.label}</label>
                                        <motion.span key={input.val} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-[#1854a1] font-black text-2xl">
                                            {input.unit === "₹" ? `₹${input.val.toLocaleString()}` : `${input.val} ${input.unit}`}
                                        </motion.span>
                                    </div>
                                    <input
                                        type="range" min={input.min} max={input.max} step={input.step} value={input.val}
                                        onChange={(e) => input.set(Number(e.target.value))}
                                        className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-[#1854a1]"
                                    />
                                </div>
                            ))}

                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="bg-blue-50/50 p-6 rounded-3xl border border-blue-100 relative overflow-hidden"
                            >
                                <motion.div
                                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                                    transition={{ repeat: Infinity, duration: 3 }}
                                    className="absolute -right-4 -top-4 w-24 h-24 bg-blue-200 blur-3xl rounded-full"
                                />
                                <h4 className="text-xs font-black text-[#1854a1] uppercase tracking-tighter mb-4">Live Impact Analysis</h4>
                                <div className="space-y-3 text-sm text-slate-700 relative z-10">
                                    <p>💰 Payback: <strong>{results.payback} years</strong></p>
                                    <p>📈 Annual: <strong>₹{results.yearly.toLocaleString()}</strong></p>
                                </div>
                                {/* Benefits Section */}
                                <div className="mt-5 space-y-4">
                                    <h4 className="text-sm font-bold uppercase tracking-wider text-[#1854a1]">
                                        Why Go Solar?
                                    </h4>

                                    <div className="space-y-3 text-sm text-slate-600">

                                        <div className="flex items-start gap-3">
                                            <div className="text-[#1854a1] font-bold">✓</div>
                                            <p>Reduce electricity bills up to 90%</p>
                                        </div>

                                        <div className="flex items-start gap-3">
                                            <div className="text-[#1854a1] font-bold">✓</div>
                                            <p>25+ Years system lifespan</p>
                                        </div>

                                        <div className="flex items-start gap-3">
                                            <div className="text-[#1854a1] font-bold">✓</div>
                                            <p>Government subsidy benefits available</p>
                                        </div>

                                        <div className="flex items-start gap-3">
                                            <div className="text-[#1854a1] font-bold">✓</div>
                                            <p>Increase property value instantly</p>
                                        </div>

                                    </div>
                                </div>

                            </motion.div>
                        </div>
                    </motion.div>

                    {/* RIGHT DASHBOARD */}
                    <div className="lg:col-span-7 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            whileHover={{ y: -5 }}
                            className="bg-[#1854a1] text-white rounded-[2.5rem] p-10 shadow-2xl shadow-blue-900/20 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-32 -mt-32 group-hover:scale-110 transition-transform duration-700" />
                            <p className="uppercase tracking-[0.2em] text-xs font-bold opacity-70">Recommended System</p>
                            <h4 className="text-8xl font-black mt-4 flex items-baseline gap-2">
                                <AnimatedNumber value={results.kw} />
                                <span className="text-2xl opacity-50">kWp</span>
                            </h4>
                        </motion.div>

                        <div className="grid md:grid-cols-2 gap-4">
                            {[
                                { title: "Monthly Savings", val: results.monthly, pref: "₹" },
                                { title: "Yearly Savings", val: results.yearly, pref: "₹" },
                                { title: "Payback Period", val: results.payback, suff: " Years" },
                                { title: "Green Impact", val: results.trees, suff: " Trees 🌳" },
                            ].map((item, idx) => (
                                <MetricCard key={idx} title={item.title} value={item.val} pref={item.pref} suff={item.suff} delay={idx * 0.1} />
                            ))}
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={downloadPDF}
                            className="w-full bg-yellow-500 text-white py-3 rounded-4xl font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3"
                        >
                            Download Report
                            <motion.span animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>→</motion.span>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

/* ---------- Metric Card with Entrance Animation ---------- */
const MetricCard = ({ title, value, pref = "", suff = "", delay }: any) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + delay }}
            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
            className="bg-white p-8 rounded-4xl border border-slate-100 shadow-sm transition-colors hover:border-blue-100"
        >
            <p className="text-xs font-black uppercase text-slate-400 tracking-widest mb-3">
                {title}
            </p>
            <h4 className="text-3xl font-black text-slate-800">
                <AnimatedNumber value={value} prefix={pref} suffix={suff} />
            </h4>
        </motion.div>
    );
};

export default SolarCalculator;