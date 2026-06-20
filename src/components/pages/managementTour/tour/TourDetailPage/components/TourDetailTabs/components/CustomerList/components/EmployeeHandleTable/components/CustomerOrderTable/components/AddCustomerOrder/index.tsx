import EditorCustomerOrder from '../EditorCustomerOrder';

const AddCustomerOrder = () => {
  return (
    <EditorCustomerOrder
      buttonLabel='Add'
      loading={false}
      onSubmit={(_values) => {
        // TODO: implement add customer order submission
      }}
    />
  );
};

export default AddCustomerOrder;
