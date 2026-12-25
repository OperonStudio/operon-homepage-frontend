import { ChevronDown } from "@operonstudio/icons";
import { type ReactNode, useState } from "react";
import { ConsoleFrame } from "../../site/console-frame";
import { EventGlyph } from "../../site/glyphs";
import { Lamp } from "../../site/lamp";
import { Status } from "../../site/status";
import { floatingCardStyle, merge, mutedStyle } from "../../site/style";
import { DAYS, EVENTS, PLACES, type Target } from "./data";
import * as classes from "./style";

const count = (value: number) => value.toLocaleString("en-US");

/** Analytics with one live page open. Picking an element shows what it counted. */
export const Picker = () => {
  const [picked, setPicked] = useState<Target>("buy");
  const { event, when, byDay, byPlace } = EVENTS[picked];
  const total = byDay.reduce((sum, value) => sum + value, 0);
  const busiestDay = Math.max(...byDay);
  const topPlace = Math.max(...byPlace);

  const target = (key: Target, className: string, children: ReactNode) => (
    <button
      type="button"
      className={className}
      aria-pressed={key === picked}
      aria-label={`Count: ${EVENTS[key].label}`}
      onClick={() => setPicked(key)}
    >
      {children}
    </button>
  );

  return (
    <ConsoleFrame
      section="Events"
      current="halden.shop/arc-lamp"
      minHeight={640}
    >
      <div {...classes.columnsStyle}>
        <div {...classes.pageStyle}>
          <div {...classes.hintStyle}>
            <EventGlyph size={15} />
            Pick something on the page to count it
          </div>
          <div {...merge(floatingCardStyle, classes.shopStyle)}>
            <div {...classes.pictureStyle}>
              {target(
                "photo",
                merge(classes.targetStyle, classes.photoTargetStyle).className,
                <Lamp />,
              )}
            </div>
            <div {...classes.textStyle}>
              <div {...classes.titleStyle}>The Arc lamp</div>
              <div {...classes.descriptionStyle}>
                Aluminium, warm light, steady arm.
              </div>
              <div {...classes.priceStyle}>119 €</div>
              {target(
                "buy",
                merge(classes.targetStyle, classes.roundTargetStyle).className,
                <span {...classes.buyStyle}>Add to basket</span>,
              )}
              {target(
                "delivery",
                classes.targetStyle.className,
                <span {...classes.deliveryStyle}>
                  Delivery and returns
                  <ChevronDown size={14} />
                </span>,
              )}
            </div>
          </div>
        </div>

        <div {...classes.resultStyle}>
          <div>
            <div {...classes.eventRowStyle}>
              <span {...classes.eventStyle}>{event}</span>
              <Status tone="live" withDot>
                Counting
              </Status>
            </div>
            <div {...mutedStyle}>{when}</div>
          </div>
          <div {...classes.ruledStyle}>
            <div {...classes.totalStyle}>{count(total)}</div>
            <div {...classes.totalNoteStyle}>in the last 7 days</div>
          </div>
          <div {...classes.daysStyle}>
            {DAYS.map((day, i) => (
              <div key={day} {...classes.dayStyle}>
                {byDay[i]}
                <span
                  {...classes.dayBarStyle}
                  style={{ height: Math.round((byDay[i] / busiestDay) * 100) }}
                />
                {day}
              </div>
            ))}
          </div>
          <div {...classes.ruledStyle}>
            {PLACES.map((place, i) => (
              <div key={place} {...classes.placeStyle}>
                {place}
                <span {...classes.placeTrackStyle}>
                  <span
                    {...classes.placeBarStyle}
                    style={{
                      width: `${Math.round((byPlace[i] / topPlace) * 100)}%`,
                    }}
                  />
                </span>
                <span {...classes.placeCountStyle}>{count(byPlace[i])}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ConsoleFrame>
  );
};
