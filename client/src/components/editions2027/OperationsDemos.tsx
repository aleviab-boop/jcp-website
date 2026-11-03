import { useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  RotateCcw,
  ShieldCheck,
  Store,
  Users,
} from "lucide-react";
import "./operations-demos.css";

const format = (value: number) => value.toLocaleString("en-IN");

function DemoFrame({
  product,
  title,
  icon,
  children,
}: {
  product: string;
  title: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="u27-ops-demo">
      <div className="u27-ops-topline">
        <span className="u27-ops-product">
          {icon}
          {product}
        </span>
        <span className="u27-ops-window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="u27-ops-body">
        <h4>{title}</h4>
        {children}
      </div>
      <div className="u27-ops-disclaimer">
        Feature illustration · Sample data
      </div>
    </div>
  );
}

function Pane({ name, children }: { name: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={name}
        className="u27-ops-pane"
        initial={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : 7 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: reduced ? 1 : 0, y: reduced ? 0 : -5 }}
        transition={{ duration: reduced ? 0 : 0.17 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export function TradePlanningDemo() {
  const [pane, setPane] = useState("Event quantities");
  const [quantity, setQuantity] = useState(40);
  const quantityId = useId();
  const total = quantity * 24;
  const plannedValue = total * 150;
  return (
    <DemoFrame
      product="GRANARY"
      title="Build the event. Balance the plan."
      icon={<CalendarDays size={16} />}
    >
      <div className="u27-ops-event">
        <div className="u27-ops-date">
          <span>DEC</span>
          <strong>12</strong>
        </div>
        <div>
          <strong>Weekend essentials</strong>
          <span>12–14 Dec · 24 stores · Draft event</span>
        </div>
        <span className="u27-ops-pill">Planning</span>
      </div>
      <div
        className="u27-ops-tabs"
        role="group"
        aria-label="Trade planning views"
      >
        {["Event quantities", "Vendor funding", "Approvals"].map(item => (
          <button
            key={item}
            type="button"
            aria-pressed={pane === item}
            onClick={() => setPane(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <Pane name={pane}>
        {pane === "Event quantities" && (
          <>
            <div className="u27-ops-metric">
              <span>Total planned units</span>
              <strong aria-live="polite">
                {format(total)}
                <ArrowUpRight size={26} />
              </strong>
              <small>{quantity} units per store × 24 stores</small>
            </div>
            <div className="u27-ops-quantity">
              <label htmlFor={quantityId}>
                Units per store <strong>{quantity}</strong>
              </label>
              <input
                id={quantityId}
                type="range"
                min="20"
                max="80"
                step="5"
                value={quantity}
                onChange={event => setQuantity(Number(event.target.value))}
              />
              <div>
                <span>20 units</span>
                <span>80 units</span>
              </div>
            </div>
            <div className="u27-ops-footnote">
              <ArrowDownLeft size={14} /> Adjust quantity to explore the event
              plan.
            </div>
          </>
        )}
        {pane === "Vendor funding" && (
          <>
            <div className="u27-ops-metric">
              <span>Proposed vendor contribution</span>
              <strong>₹{format(plannedValue * 0.12)}</strong>
              <small>12% of the sample event value</small>
            </div>
            <dl className="u27-ops-ledger">
              <div>
                <dt>Planned event value</dt>
                <dd>₹{format(plannedValue)}</dd>
              </div>
              <div>
                <dt>Units in this plan</dt>
                <dd>{format(total)}</dd>
              </div>
              <div>
                <dt>Funding status</dt>
                <dd className="u27-ops-pending">For review</dd>
              </div>
            </dl>
          </>
        )}
        {pane === "Approvals" && (
          <>
            <div className="u27-ops-workflow">
              <div>
                <CheckCircle2 size={20} />
                <span>
                  <strong>Event plan prepared</strong>
                  <small>{format(total)} units across 24 stores</small>
                </span>
                <span className="u27-ops-pill">Ready</span>
              </div>
              <div>
                <Clock3 size={20} />
                <span>
                  <strong>Commercial review</strong>
                  <small>Quantities and proposed funding</small>
                </span>
                <span className="u27-ops-pill">Pending</span>
              </div>
              <div>
                <ShieldCheck size={20} />
                <span>
                  <strong>Final approval</strong>
                  <small>Review before moving forward</small>
                </span>
                <span className="u27-ops-pill">Pending</span>
              </div>
            </div>
            <p className="u27-ops-note">
              Explore the review flow. This illustration does not activate a
              promotion.
            </p>
          </>
        )}
      </Pane>
    </DemoFrame>
  );
}

const storeChecklist = [
  {
    title: "Set the front-of-store display",
    detail: "Place the featured collection in the entrance zone.",
  },
  {
    title: "Check the price communication",
    detail: "Review the offer signage against the event brief.",
  },
  {
    title: "Complete the readiness check",
    detail: "Confirm the display is ready for customers.",
  },
];

export function StoreTasksDemo() {
  const [role, setRole] = useState("Store manager");
  const [checks, setChecks] = useState<boolean[]>([false, false, false]);
  const roleId = useId();
  const reduced = useReducedMotion();
  const completed = checks.filter(Boolean).length;
  return (
    <DemoFrame
      product="PULSE POINT"
      title="A brief. An owner. A ready store."
      icon={<ClipboardCheck size={16} />}
    >
      <div className="u27-ops-task-header">
        <span className="u27-ops-task-icon">
          <Store size={27} />
        </span>
        <div>
          <strong>Weekend display setup</strong>
          <span>Store operations · Example task</span>
        </div>
      </div>
      <div className="u27-ops-assignment">
        <label htmlFor={roleId}>
          <Users size={15} /> Assign to
        </label>
        <select
          id={roleId}
          value={role}
          onChange={event => setRole(event.target.value)}
        >
          <option>Store manager</option>
          <option>Visual merchandiser</option>
        </select>
      </div>
      <div className="u27-ops-progress-label">
        <span>Readiness checklist</span>
        <strong aria-live="polite">{completed} of 3 complete</strong>
      </div>
      <div
        className="u27-ops-progress"
        role="progressbar"
        aria-label="Task completion"
        aria-valuemin={0}
        aria-valuemax={3}
        aria-valuenow={completed}
      >
        <motion.span
          animate={{ width: `${(completed / 3) * 100}%` }}
          transition={{ duration: reduced ? 0 : 0.35 }}
        />
      </div>
      <div className="u27-ops-checklist">
        {storeChecklist.map((item, index) => (
          <button
            key={item.title}
            className={checks[index] ? "is-checked" : ""}
            type="button"
            aria-pressed={checks[index]}
            onClick={() =>
              setChecks(current =>
                current.map((checked, itemIndex) =>
                  itemIndex === index ? !checked : checked
                )
              )
            }
          >
            <span className="u27-ops-checkbox" aria-hidden="true">
              {checks[index] && <Check size={14} />}
            </span>
            <span>
              <strong>{item.title}</strong>
              <small>{item.detail}</small>
            </span>
          </button>
        ))}
      </div>
      <div className="u27-ops-task-bottom">
        <span aria-live="polite">
          {completed === 3
            ? "Example checklist complete"
            : `Assigned to ${role.toLowerCase()}`}
        </span>
        <button
          type="button"
          onClick={() => {
            setChecks([false, false, false]);
            setRole("Store manager");
          }}
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>
    </DemoFrame>
  );
}

const vendorViews = [
  {
    name: "Sourcing",
    title: "Know the partner behind the product.",
    fields: [
      {
        name: "Business profile",
        detail: "Company details and points of contact",
        complete: true,
      },
      {
        name: "Category fit",
        detail: "Apparel · Knits and everyday essentials",
        complete: true,
      },
      {
        name: "Sourcing review",
        detail: "Buyer review of the supplier profile",
        complete: false,
      },
    ],
  },
  {
    name: "Compliance",
    title: "Bring the required checks into view.",
    fields: [
      {
        name: "Registration documents",
        detail: "Company registration and supporting records",
        complete: true,
      },
      {
        name: "Policy acknowledgement",
        detail: "Supplier policies received for review",
        complete: true,
      },
      {
        name: "Compliance review",
        detail: "Document validation by the review team",
        complete: false,
      },
    ],
  },
  {
    name: "Quality",
    title: "Make quality part of onboarding.",
    fields: [
      {
        name: "Quality profile",
        detail: "Production and quality-control information",
        complete: true,
      },
      {
        name: "Supporting documents",
        detail: "Relevant sample reports attached",
        complete: true,
      },
      {
        name: "Quality review",
        detail: "Review of submitted quality information",
        complete: false,
      },
    ],
  },
];

export function VendorReviewDemo() {
  const [view, setView] = useState(0);
  const current = vendorViews[view];
  return (
    <DemoFrame
      product="INTELLIHQ"
      title="One vendor. The right review teams."
      icon={<FileCheck2 size={16} />}
    >
      <div className="u27-ops-vendor">
        <span className="u27-ops-vendor-avatar">AW</span>
        <div>
          <strong>Atlas Weave</strong>
          <span>Example vendor · Apparel</span>
        </div>
        <span className="u27-ops-pill">In review</span>
      </div>
      <div
        className="u27-ops-tabs"
        role="group"
        aria-label="Vendor review team"
      >
        {vendorViews.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={view === index}
            onClick={() => setView(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <Pane name={current.name}>
        <div className="u27-ops-review-heading">
          <span>{current.name} workspace</span>
          <strong>{current.title}</strong>
        </div>
        <div className="u27-ops-review-list">
          {current.fields.map(field => (
            <div key={field.name}>
              {field.complete ? (
                <CheckCircle2 size={18} />
              ) : (
                <Clock3 size={18} />
              )}
              <span>
                <strong>{field.name}</strong>
                <small>{field.detail}</small>
              </span>
              <span
                className={
                  field.complete ? "u27-ops-received" : "u27-ops-pending"
                }
              >
                {field.complete ? "Received" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </Pane>
      <div className="u27-ops-availability">
        <span /> Available · Selected onboarding workflows
      </div>
    </DemoFrame>
  );
}
