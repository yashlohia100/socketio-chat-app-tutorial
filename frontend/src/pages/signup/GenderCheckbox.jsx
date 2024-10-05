function GenderCheckbox({ selectedGender, onCheckboxChange }) {
  return (
    <div className="flex">
      <div className="form-control">
        <label htmlFor="male" className="label cursor-pointer gap-2">
          <span className="label-text">Male</span>
          <input
            type="checkbox"
            name="gender"
            id="male"
            className="checkbox border-slate-900"
            checked={selectedGender === 'male'}
            onChange={() => onCheckboxChange('male')}
          />
        </label>
      </div>

      <div className="form-control">
        <label htmlFor="female" className="label cursor-pointer gap-2">
          <span className="label-text">Female</span>
          <input
            type="checkbox"
            name="gender"
            id="female"
            className="checkbox border-slate-900"
            checked={selectedGender === 'female'}
            onChange={() => onCheckboxChange('female')}
          />
        </label>
      </div>
    </div>
  );
}

export default GenderCheckbox;
