import type {
  ColumnCount,
  ColumnGap,
  ColumnRule,
  ColumnRuleColor,
  ColumnRuleStyle,
  ColumnRuleWidth,
  ColumnWidth,
} from './shared/types.js';

type MultiColumnOptionsProps = {
  columnCount: ColumnCount | undefined;
  columnGap: ColumnGap | undefined;
  columnRule: ColumnRule | undefined;
  columnRuleColor: ColumnRuleColor | undefined;
  columnRuleStyle: ColumnRuleStyle | undefined;
  columnRuleWidth: ColumnRuleWidth | undefined;
  columnWidth: ColumnWidth | undefined;
  setColumnCount: (columnCount: ColumnCount | undefined) => void;
  setColumnGap: (columnGap: ColumnGap | undefined) => void;
  setColumnRule: (columnRule: ColumnRule | undefined) => void;
  setColumnRuleColor: (columnRuleColor: ColumnRuleColor | undefined) => void;
  setColumnRuleStyle: (columnRuleStyle: ColumnRuleStyle | undefined) => void;
  setColumnRuleWidth: (columnRuleWidth: ColumnRuleWidth | undefined) => void;
  setColumnWidth: (columnWidth: ColumnWidth | undefined) => void;
};

export default function MultiColumnOptions(props: MultiColumnOptionsProps) {
  const {
    columnCount,
    columnGap,
    columnRule,
    columnRuleColor,
    columnRuleStyle,
    columnRuleWidth,
    columnWidth,
    setColumnCount,
    setColumnGap,
    setColumnRule,
    setColumnRuleColor,
    setColumnRuleStyle,
    setColumnRuleWidth,
    setColumnWidth,
  } = props;

  function onColumnCountChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setColumnCount(value === '' ? undefined : value === 'auto' ? 'auto' : Number(value));
  }

  function onColumnWidthChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setColumnWidth(value === '' ? undefined : value);
  }

  function onColumnGapChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setColumnGap(value === '' ? undefined : value);
  }

  function onColumnRuleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setColumnRule(value === '' ? undefined : value);
  }

  function onColumnRuleWidthChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setColumnRuleWidth(value === '' ? undefined : value);
  }

  function onColumnRuleStyleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const { value } = event.target;
    setColumnRuleStyle(
      value === '' ? undefined : (value as ColumnRuleStyle),
    );
  }

  function onColumnRuleColorChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { value } = event.target;
    setColumnRuleColor(value === '' ? undefined : value);
  }

  return (
    <fieldset>
      <legend>Multi-column options</legend>

      <div>
        <label htmlFor="columnCount">Column count:</label>
        <input
          id="columnCount"
          onChange={onColumnCountChange}
          placeholder="e.g. 2 or 'auto'"
          type="text"
          value={columnCount ?? ''}
        />
      </div>

      <div>
        <label htmlFor="columnWidth">Column width:</label>
        <input
          id="columnWidth"
          onChange={onColumnWidthChange}
          placeholder="e.g. '200px' or 'auto'"
          type="text"
          value={columnWidth ?? ''}
        />
      </div>

      <div>
        <label htmlFor="columnGap">Column gap:</label>
        <input
          id="columnGap"
          onChange={onColumnGapChange}
          placeholder="e.g. '20px' or '1em'"
          type="text"
          value={columnGap ?? ''}
        />
      </div>

      <div>
        <label htmlFor="columnRule">Column rule (shorthand):</label>
        <input
          id="columnRule"
          onChange={onColumnRuleChange}
          placeholder="e.g. '1px solid black'"
          type="text"
          value={columnRule ?? ''}
        />
      </div>

      <div>
        <label htmlFor="columnRuleWidth">Column rule width:</label>
        <input
          id="columnRuleWidth"
          onChange={onColumnRuleWidthChange}
          placeholder="e.g. '1px' or 'thin'"
          type="text"
          value={columnRuleWidth ?? ''}
        />
      </div>

      <div>
        <label htmlFor="columnRuleStyle">Column rule style:</label>
        <select
          id="columnRuleStyle"
          onChange={onColumnRuleStyleChange}
          value={columnRuleStyle ?? ''}
        >
          <option value="">None</option>
          <option value="none">none</option>
          <option value="hidden">hidden</option>
          <option value="dotted">dotted</option>
          <option value="dashed">dashed</option>
          <option value="solid">solid</option>
          <option value="double">double</option>
          <option value="groove">groove</option>
          <option value="ridge">ridge</option>
          <option value="inset">inset</option>
          <option value="outset">outset</option>
        </select>
      </div>

      <div>
        <label htmlFor="columnRuleColor">Column rule color:</label>
        <input
          id="columnRuleColor"
          onChange={onColumnRuleColorChange}
          placeholder="e.g. 'black' or '#ccc'"
          type="text"
          value={columnRuleColor ?? ''}
        />
      </div>
    </fieldset>
  );
}
