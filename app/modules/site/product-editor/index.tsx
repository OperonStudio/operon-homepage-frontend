import { Plus } from "@operonstudio/icons";
import { Card, Select } from "@operonstudio/ui";
import { useId, useState } from "react";
import { ConsoleFrame } from "../console-frame";
import { Lamp } from "../lamp";
import { Status } from "../status";
import { floatingCardStyle, merge } from "../style";
import { VARIANTS, type VariantKey } from "./data";
import * as classes from "./style";

const Field = ({ label, value }: { label: string; value: string }) => (
  <div {...classes.fieldStyle}>
    {label}
    <div {...classes.fieldValueStyle}>{value}</div>
  </div>
);

/** Compose with one page open. Picking a version or a visitor changes all of it. */
export const ProductEditor = ({ minHeight }: { minHeight: number }) => {
  const selectId = useId();
  const [picked, setPicked] = useState<VariantKey>("es");
  const index = VARIANTS.findIndex((variant) => variant.key === picked);
  const variant = VARIANTS[index];

  return (
    <ConsoleFrame
      section="Content"
      current="arc-lamp"
      page="arc-lamp"
      minHeight={minHeight}
      status={
        <Status tone="live" withDot>
          Version 15
        </Status>
      }
    >
      <div {...classes.tabsStyle} aria-hidden="true">
        {["Variants", "Rules", "Versions", "Results"].map((tab) => (
          <span
            key={tab}
            {...classes.tabStyle}
            data-active={tab === "Variants"}
          >
            {tab}
          </span>
        ))}
      </div>
      <div {...classes.columnsStyle}>
        <div {...classes.variantsStyle}>
          {VARIANTS.map(({ key, label, rule }) => (
            <Card
              key={key}
              shadow="none"
              padding="sm"
              className={classes.variantStyle.className}
              onClick={() => setPicked(key)}
              aria-pressed={key === picked}
            >
              <span {...classes.variantLabelStyle}>{label}</span>
              <span {...classes.variantRuleStyle}>{rule}</span>
            </Card>
          ))}
          <div {...classes.addStyle} aria-hidden="true">
            <Plus size={16} />
            Add a variant
          </div>
        </div>

        <div {...classes.fieldsStyle}>
          <Field label="Title" value={variant.title} />
          <Field label="Description" value={variant.description} />
          <div {...classes.fieldPairStyle}>
            <Field label="Price" value={variant.price} />
            <Field label="Was" value={variant.was} />
          </div>
          <Field label="Button" value={variant.button} />
        </div>

        <div {...classes.previewStyle}>
          <div {...classes.pickerStyle}>
            <label htmlFor={selectId}>See it as</label>
            <div {...classes.selectWrapStyle}>
              <Select
                id={selectId}
                className={classes.selectStyle.className}
                value={picked}
                onChange={(e) => setPicked(e.target.value as VariantKey)}
                options={VARIANTS.map(({ key, visitor }) => ({
                  value: key,
                  label: visitor,
                }))}
              />
            </div>
          </div>
          <div {...merge(floatingCardStyle, classes.shopStyle)}>
            <div {...classes.shopPictureStyle}>
              <Lamp />
            </div>
            <div {...classes.shopTextStyle}>
              <div {...classes.shopTitleStyle}>{variant.title}</div>
              <div {...classes.shopPriceStyle}>
                {variant.price}
                {variant.was && <s {...classes.shopWasStyle}>{variant.was}</s>}
              </div>
              <span {...classes.shopButtonStyle}>{variant.button}</span>
            </div>
          </div>
          <div {...merge(floatingCardStyle, classes.reasonsStyle)}>
            <div {...classes.reasonsTitleStyle}>Why they see this</div>
            {VARIANTS.map(({ key, label, rule }, i) => (
              <div
                key={key}
                {...classes.reasonStyle}
                data-matched={i === index}
              >
                <span {...classes.reasonDotStyle} data-matched={i === index} />
                <span {...classes.reasonLabelStyle}>
                  {key === "default" ? label : rule}
                </span>
                <span {...classes.reasonResultStyle}>
                  {i === index ? "Matched" : i < index ? "No" : "Not checked"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ConsoleFrame>
  );
};
