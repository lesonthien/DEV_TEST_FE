import EditorCustomerOrder from '../EditorCustomerOrder';

const AddCustomerOrder = () => {
  return (
    <EditorCustomerOrder
      buttonLabel='Add'
      loading={false}
      onSubmit={() => { /* TODO: implement submit */ }}
    />
  );
};

export default AddCustomerOrder;
