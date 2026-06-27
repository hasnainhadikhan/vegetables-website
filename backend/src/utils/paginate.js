const paginate = async (model, query = {}, page = 1, limit = 10, populate = '') => {
  const skip = (page - 1) * limit;
  const total = await model.countDocuments(query);
  const pages = Math.ceil(total / limit);

  const results = await model.find(query).skip(skip).limit(limit).populate(populate);

  return {
    results,
    page,
    pages,
    total,
  };
};

export default paginate;
