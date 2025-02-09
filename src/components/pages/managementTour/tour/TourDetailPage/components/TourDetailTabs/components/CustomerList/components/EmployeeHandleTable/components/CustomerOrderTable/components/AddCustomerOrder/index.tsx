import EditorCustomerOrder from '../EditorCustomerOrder';

const AddCustomerOrder = () => {
  return (
    <EditorCustomerOrder
      buttonLabel='Add'
      loading={false}
      onSubmit={(values) => console.log(values)}
    />
  );
};

export default AddCustomerOrder;
