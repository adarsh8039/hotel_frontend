import Fuse from "fuse.js";

const handleFilter = ({
  event,
  dataWithSerialNumber,
  setrecord,
  keys_search,
}) => {
  const query = event.target.value.toLowerCase();
  let newdata;

  if (!keys_search || keys_search.length === 0) {
    return;
  }

  if (query.trim() === "") {
    newdata = dataWithSerialNumber;
  } else {
    const fuse = new Fuse(dataWithSerialNumber, {
      keys: keys_search,
      threshold: 0.2, // Adjusted threshold for stricter matching
    });
    newdata = fuse.search(query).map((result) => result.item);
  }

  setrecord(newdata);
};

export default handleFilter;
