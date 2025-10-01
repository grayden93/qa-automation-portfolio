describe("ReqRes API", () => {
  const api = "https://reqres.in/api";

  it("GET list users (page 2)", () => {
    cy.request("GET", `${api}/users?page=2`).then((res) => {
      expect(res.status).to.eq(200);
      expect(res.body).to.have.property("page", 2);
      expect(res.body).to.have.property("data").and.to.be.an("array").and.not.be
        .empty;
      const user = res.body.data[0];
      expect(user).to.have.all.keys(
        "id",
        "email",
        "first_name",
        "last_name",
        "avatar"
      );
    });
  });

  it("POST create user", () => {
    const payload = { name: "Razvan QA", job: "Automation Engineer" };
    cy.request("POST", `${api}/users`, payload).then((res) => {
      expect(res.status).to.eq(201);
      expect(res.body).to.include({ name: payload.name, job: payload.job });
      expect(res.body).to.have.property("id");
      expect(res.body).to.have.property("createdAt");
    });
  });

  it("DELETE user returns 204", () => {
    cy.request({
      method: "DELETE",
      url: `${api}/users/2`,
      failOnStatusCode: false,
    }).then((res) => {
      expect(res.status).to.eq(204);
    });
  });
});
