import React from "react";

const Blogs = () => {
  return (
    <div>
      <h1 className="text-center font-bold text-4xl my-5">Blogs</h1>
      <div className="min-h-screen flex-col">
        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="react-faq" defaultChecked />
          <div className="collapse-title font-semibold text-2xl">
            1. What is useState and how does it work in React?
          </div>
          <div className="collapse-content text-md">
            <p>
              <code>useState</code> is a React Hook that lets you add state to
              functional components. It returns an array with two elements: the
              current state value and a function to update it. When you call the
              update function, React re-renders the component with the new
              value. Example:
            </p>
            <pre>
              {`const [count, setCount] = useState(0);
setCount(count + 1);`}
            </pre>
          </div>
        </div>

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="react-faq" />
          <div className="collapse-title font-semibold text-2xl">
            2. What is the purpose of useEffect in React?
          </div>
          <div className="collapse-content text-md">
            <p>
              <code>useEffect</code> lets you perform side effects in function
              components — like fetching data, subscribing to events, or
              manipulating the DOM. It runs after render by default, and you can
              control when it runs using the dependency array. An empty array
              means it runs only once on mount.
            </p>
          </div>
        </div>

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="react-faq" />
          <div className="collapse-title font-semibold text-2xl">
            3. What is a custom hook in React and when should you use one?
          </div>
          <div className="collapse-content text-md">
            <p>
              A custom hook is a JavaScript function whose name starts with{" "}
              <code>use</code> and allows you to reuse stateful logic between
              components. You should create one when multiple components need
              the same state or side-effect logic, helping you keep code clean
              and DRY.
            </p>
          </div>
        </div>

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="react-faq" />
          <div className="collapse-title font-semibold text-2xl">
            4. Difference between controlled and uncontrolled components. Which
            one is better?
          </div>
          <div className="collapse-content text-md">
            <p>
              <b>Controlled components</b> store form data in React state and
              update via <code>onChange</code> handlers.
              <b>Uncontrolled components</b> store data in the DOM and are
              accessed via <code>ref</code>. Controlled components offer better
              control, validation, and predictability — generally preferred in
              modern apps.
            </p>
          </div>
        </div>

        <div className="collapse collapse-arrow bg-base-100 border border-base-300">
          <input type="radio" name="react-faq" />
          <div className="collapse-title font-semibold text-2xl">
            5. Tell us something about useFormStatus() in React.
          </div>
          <div className="collapse-content text-md">
            <p>
              <code>useFormStatus()</code> is a React hook (introduced in React
              18 with Next.js app router) that lets you check the status of a
              form submission, like whether it’s currently pending. It's helpful
              for showing loading indicators or disabling buttons while a form
              is being processed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
