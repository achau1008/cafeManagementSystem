import Image from "next/image";
import { useId } from "react";

import {
  ChefHat,
  ChartNoAxesCombined,
  UsersRound,
} from "lucide-react";

const features = [
  {
    icon: ChefHat,
    title: "Kitchen Operations",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Sales Analytics",
  },
  {
    icon: UsersRound,
    title: "Team Management",
  },
] as const;

export default function AuthHero() {
  const id = useId();

  const clipId = `auth-hero-clip-${id}`;
  const gradientId = `auth-hero-gradient-${id}`;

  return (
    <section
      aria-label="Mentroid Café workspace"
      className="
        auth-hero relative isolate
        flex min-h-0 min-w-0
        flex-col justify-between
        lg:h-full
      "
    >
      {/* SVG clipping definition */}

      <svg
        aria-hidden="true"
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <defs>
          <clipPath
            id={clipId}
            clipPathUnits="objectBoundingBox"
          >
            <path
              d="
                M 0 0
                H 0.9
                Q 1.08 0.5 0.9 1
                H 0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      {/* =====================================
          Desktop background and curved edge
          ===================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-y-0 left-0 -z-10
          hidden w-[calc(100%+40px)]
          lg:block
        "
      >
        {/* Clipped image and overlays */}

        <div
          className="absolute inset-0"
          style={{
            clipPath: `url(#${clipId})`,
          }}
        >
          <Image
            src="/images/cafe.png"
            alt=""
            fill
            priority
            quality={90}
            sizes="
              (min-width: 1280px) 62vw,
              (min-width: 1024px) 60vw,
              100vw
            "
            className="
              object-cover
              object-center
            "
          />

          {/* Horizontal overlay */}

          <div
            className="
              absolute inset-0
              bg-linear-to-r
              from-[#020c11]/85
              via-[#020c11]/50
              to-[#020c11]/20
            "
          />

          {/* Vertical overlay */}

          <div
            className="
              absolute inset-0
              bg-linear-to-t
              from-[#020c11]/90
              via-transparent
              to-[#020c11]/35
            "
          />
        </div>

        {/* Curved divider */}

        <svg
          viewBox="0 0 1000 1000"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#00c9dc"
              />

              <stop
                offset="50%"
                stopColor="#f4ba68"
              />

              <stop
                offset="100%"
                stopColor="#00c9dc"
              />
            </linearGradient>
          </defs>

          <path
            d="M 900 0 Q 1080 500 900 1000"
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            opacity="0.8"
          />
        </svg>
      </div>

      {/* =====================================
          Brand identity
          ===================================== */}

      <div
        className="
          relative z-10
          flex shrink-0 items-center
          justify-center gap-3
          lg:justify-start
        "
      >
        <Image
          src="/images/mentoroid-logo.png"
          alt="Mentroid logo"
          width={64}
          height={64}
          priority
          className="
            h-12 w-12 shrink-0
            object-contain
            lg:h-16 lg:w-16
          "
        />

        <div>
          <p
            className="
              text-2xl font-semibold
              tracking-tight text-white
              xl:text-3xl
            "
          >
            Mentoroid{" "}
            <span className="text-brand-accent">
              Café
            </span>
          </p>

          <p
            className="
              mt-1 text-[9px] font-medium
              tracking-[0.22em]
              text-slate-300
            "
          >
            CAFÉ MANAGEMENT SYSTEM
          </p>
        </div>
      </div>

      {/* =====================================
          Main branding content
          ===================================== */}

      <div
        className="
          relative z-10
          hidden max-w-[650px]
          py-4 lg:block
        "
      >
        {/* Decorative gold accent */}

        <div
          aria-hidden="true"
          className="
            mb-5 h-[3px] w-10
            rounded-full bg-brand-accent
          "
        />

        <p
          className="
            mb-3 text-[10px] font-medium
            uppercase tracking-[0.25em]
            text-brand-accent
          "
        >
          Your operations workspace
        </p>

        {/* Main heading */}

        <h2
          className="
            auth-hero-heading
            font-semibold leading-[1.12]
            tracking-[-0.04em]
            text-white
          "
        >
          Manage operations.

          <span
            className="
              mt-1 block
              text-brand-accent
            "
          >
            Elevate every service.
          </span>
        </h2>

        {/* Supporting description */}

        <p
          className="
            mt-4 max-w-[440px]
            text-sm leading-relaxed
            text-slate-300
            xl:text-base
          "
        >
          A dedicated workspace for your café team
          to manage orders, monitor performance
          and keep every service running smoothly.
        </p>

        {/* Feature cards */}

        <div
          className="
            auth-secondary-content
            mt-6 grid max-w-[530px]
            grid-cols-3 gap-3
          "
        >
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="
                  auth-feature
                  flex flex-col
                  items-center justify-center
                  gap-2 rounded-xl
                  border border-white/15
                  bg-[#0c2733]/45
                  p-3 text-center
                  backdrop-blur-md
                  transition-colors
                  duration-200
                  hover:border-brand-accent/40
                "
              >
                <Icon
                  size={24}
                  strokeWidth={1.6}
                  className="text-brand-accent"
                  aria-hidden="true"
                />

                <p
                  className="
                    text-xs font-medium
                    leading-relaxed
                    text-slate-100
                  "
                >
                  {feature.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================
          Branding footer
          ===================================== */}

      <footer
        className="
          relative z-10
          hidden shrink-0
          items-center gap-3
          text-[9px] font-medium
          tracking-[0.14em]
          text-slate-300
          lg:flex
        "
      >
        <span>MENTROID CAFÉ</span>

        <span
          aria-hidden="true"
          className="
            h-1 w-1 rounded-full
            bg-brand-accent
          "
        />

        <span>BUILT FOR BETTER OPERATIONS</span>
      </footer>
    </section>
  );
}