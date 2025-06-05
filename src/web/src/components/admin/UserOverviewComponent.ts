import { User, UserListResponse } from "@shared/types";
import { css, html, htmlArray } from "@web/helpers/webComponents";
import { IUserService } from "@web/interfaces/admin/IUserService";
import { UserService } from "@web/services/admin/UserService";

const styles: string = css`
    :host {
        display: block;
        padding: 20px;
    }

    .green {
        color: green;
    }

    .red {
        color: red;
    }

    mark {
        background-color: greenyellow;
        padding: 0 !important;
    }
`;

export class AdminUserOverviewComponent extends HTMLElement {
    private _userService: IUserService = new UserService();

    // private allUsers: User[] = [
    //     {
    //         id: 1,
    //         firstName: "John",
    //         lastName: "Doe",
    //         emailAddress: "johndoe@gmail.com",
    //         dateOfBirth: "1990-01-01",
    //         isVerified: true,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 2,
    //         firstName: "Jane",
    //         lastName: "Smith",
    //         emailAddress: "janesmith@hotmail.com",
    //         dateOfBirth: "1985-05-15",
    //         isVerified: true,
    //         isAdmin: true,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 3,
    //         firstName: "Michael",
    //         lastName: "Johnson",
    //         emailAddress: "mjohnson@yahoo.com",
    //         dateOfBirth: "1992-09-23",
    //         isVerified: false,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 4,
    //         firstName: "Emily",
    //         lastName: "Williams",
    //         emailAddress: "emily.williams@gmail.com",
    //         dateOfBirth: "1988-12-10",
    //         isVerified: true,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 5,
    //         firstName: "David",
    //         lastName: "Brown",
    //         emailAddress: "dbrown@outlook.com",
    //         dateOfBirth: "1995-03-07",
    //         isVerified: false,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 6,
    //         firstName: "Sarah",
    //         lastName: "Davis",
    //         emailAddress: "sarah.davis@gmail.com",
    //         dateOfBirth: "1991-07-19",
    //         isVerified: true,
    //         isAdmin: true,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 7,
    //         firstName: "Robert",
    //         lastName: "Miller",
    //         emailAddress: "rmiller@protonmail.com",
    //         dateOfBirth: "1987-11-30",
    //         isVerified: true,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 8,
    //         firstName: "Lisa",
    //         lastName: "Wilson",
    //         emailAddress: "lisa.wilson@yahoo.com",
    //         dateOfBirth: "1993-02-14",
    //         isVerified: false,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 9,
    //         firstName: "James",
    //         lastName: "Taylor",
    //         emailAddress: "jtaylor@gmail.com",
    //         dateOfBirth: "1989-08-25",
    //         isVerified: true,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    //     {
    //         id: 10,
    //         firstName: "Maria",
    //         lastName: "Garcia",
    //         emailAddress: "mgarcia@hotmail.com",
    //         dateOfBirth: "1994-06-03",
    //         isVerified: true,
    //         isAdmin: false,
    //         password: null,
    //         verificationCode: null,
    //     },
    // ];

    private allUsers: User[] = [];
    private filteredUsers: User[] = [];
    private searchTerm: string = "";
    private debounceTimer: number | null = null;

    /**
     * Constructor for the AdminUserOverviewComponent.
     * Initializes the component and sets up initial state.
     */
    public connectedCallback(): void {
        this.attachShadow({ mode: "open" });
        void this.getState();
    }

    public async getState(): Promise<void> {
        try {
            const usersResponse: UserListResponse = await this._userService.getUsers();

            this.allUsers = usersResponse.users;
            this.filteredUsers = [...this.allUsers];

            this.render();
        }
        catch (error: unknown) {
            console.error("Error fetching user list:", error);
        }
    }

    /**
     * Builds the HTML structure
     */
    private render(): void {
        if (!this.shadowRoot) {
            return;
        }

        // Create an empty array to hold the elements
        const elements: HTMLElement[] = [];

        // Create a style element with the component styles
        const stylesDiv: HTMLElement = html`
            <style>
                ${styles}
            </style>
        `;

        // Create the main container for the component
        // This will hold all the content
        const container: HTMLElement = this.createContainer();

        // Create the Bootstrap styles and scripts
        const bootstrap: HTMLElement[] = htmlArray`
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" 
                integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
            <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js"
                integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
        `;

        // Add the styles, container, and bootstrap elements to the elements array
        elements.push(stylesDiv);
        elements.push(container);
        elements.push(...bootstrap);

        // Clear the shadow root and append all elements
        this.shadowRoot.firstChild?.remove();
        this.shadowRoot.append(...elements);

        // Attach event listeners after rendering
        this.attachEventListeners();
    }

    /**
     * Attaches event listeners to the search input and clear button.
     */
    private attachEventListeners(): void {
        const searchInput: HTMLInputElement | null = this.shadowRoot?.querySelector("#userSearch") as HTMLInputElement | null;
        if (searchInput) {
            searchInput.addEventListener("input", e => this.handleSearch(e));
        }

        const clearButton: HTMLButtonElement | null = this.shadowRoot?.querySelector("#clearSearch") as HTMLButtonElement | null;
        if (clearButton) {
            clearButton.addEventListener("click", () => this.clearSearch());
        }
    }

    /**
     * Handles the search input event with debouncing.
     * @param event The input event triggered by the search input.
     */
    private handleSearch(event: Event): void {
        // Ensure the event target is an HTMLInputElement
        const target: HTMLInputElement = event.target as HTMLInputElement;
        const searchValue: string = target.value;

        // Debounce logic to prevent excessive filtering

        // Clear previous timer
        if (this.debounceTimer) {
            clearTimeout(this.debounceTimer);
        }

        // Set new timer for debouncing
        this.debounceTimer = window.setTimeout(() => {
            this.searchTerm = searchValue.toLowerCase().trim();

            if (this.searchTerm === "") {
                this.filteredUsers = [...this.allUsers];
            }
            else {
                this.filteredUsers = this.allUsers.filter(user =>
                    this.matchesSearchTerm(user, this.searchTerm)
                );
            }

            // Update only the table container
            this.updateTable();
        }, 300); // 300ms delay
    }

    /**
     * Clears the search input and resets the filtered users to all users.
     */
    private clearSearch(): void {
        this.searchTerm = "";
        this.filteredUsers = [...this.allUsers];

        // Clear the search input field
        const searchInput: HTMLInputElement | null = this.shadowRoot?.querySelector("#userSearch") as HTMLInputElement | null;
        if (searchInput) {
            searchInput.value = "";
        }

        // Update the table to show all users
        this.updateTable();
    }

    /**
     * Checks if a user matches the search term.
     * @param user The user object to check.
     * @param searchTerm The search term to match against.
     * @returns True if the user matches the search term, false otherwise.
     */
    private matchesSearchTerm(user: User, searchTerm: string): boolean {
        return (
            user.id.toString().includes(searchTerm) ||
            user.firstName.toLowerCase().includes(searchTerm) ||
            user.lastName?.toLowerCase().includes(searchTerm) ||
            user.emailAddress.toLowerCase().includes(searchTerm) ||
            `${user.firstName} ${user.lastName}`.toLowerCase().includes(searchTerm)
        );
    }

    /**
     * Updates the table with the current filtered users and search term.
     * Also updates the results count.
     */
    private updateTable(): void {
        // Get the table container element, remove its content, and append the new table
        const tableContainer: HTMLElement | null = this.shadowRoot?.querySelector("#tableContainer") as HTMLElement | null;
        if (tableContainer) {
            tableContainer.innerHTML = "";
            tableContainer.appendChild(this.createTable());
        }

        // Also update the results count
        const resultsCount: HTMLElement | null = this.shadowRoot?.querySelector("#resultsCount") as HTMLElement | null;
        if (resultsCount) {
            resultsCount.textContent = `Showing ${this.filteredUsers.length} of ${this.allUsers.length} users`;
        }
    }

    /**
     * Creates the main container for the user overview component.
     * @returns The main container element.
     */
    private createContainer(): HTMLElement {
        return html`
            <div class="container">
                <div class="d-flex justify-content-between align-items-center mb-4">
                    <h1 class="h3">User Overview</h1>
                    <button class="btn btn-primary" title="Add User">
                        <i class="bi bi-plus-square"></i> Add User
                    </button>
                </div>
                <hr>
                
                <!-- Search Bar -->
                <div class="row mb-3">
                    <div class="col-md-6">
                        <div class="input-group">
                            <span class="input-group-text">
                                <i class="bi bi-search"></i>
                            </span>
                            <input 
                                type="text" 
                                id="userSearch"
                                class="form-control" 
                                placeholder="Search by name, email, or ID..."
                                value="${this.searchTerm}"
                            >
                            <button 
                                class="btn btn-outline-secondary" 
                                type="button" 
                                id="clearSearch"
                                title="Clear search"
                            >
                                <i class="bi bi-x-lg"></i>
                            </button>
                        </div>
                    </div>
                    <div class="col-md-6 text-end">
                        <span class="text-muted" id="resultsCount">
                            Showing ${this.filteredUsers.length} of ${this.allUsers.length} users
                        </span>
                    </div>
                </div>
                
                <!-- Table Container -->
                <div id="tableContainer">
                    ${this.createTable()}
                </div>
            </div>
        `;
    }

    /**
     * Creates the user table with filtered users.
     * If no users match the search term, it shows an info message.
     * @returns The table element containing the user data.
     */
    private createTable(): HTMLElement {
        // If no users match the search term, show an info message
        if (this.filteredUsers.length === 0) {
            return html`
                <div class="alert alert-info" role="alert">
                    <i class="bi bi-info-circle"></i> No users found matching "${this.searchTerm}"
                </div>
            `;
        }

        // Create the table with the filtered users
        return html`
            <table class="table table-striped table-hover">
                <thead>
                    <tr>
                        <th scope="col">ID</th>
                        <th scope="col">Name</th>
                        <th scope="col">Email</th>
                        <th scope="col">DOB</th>
                        <th scope="col">Verified?</th>
                        <th scope="col">Admin?</th>
                        <th scope="col">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.filteredUsers.map((user: User) => this.createRow(user)).join("")}
                </tbody>
            </table>`;
    }

    /**
     * Creates a table row for a user with highlighted search matches.
     * @param user The user object to create the row for.
     * @returns The HTML string for the table row.
     */
    private createRow(user: User): string {
        // Highlight search matches
        const highlightedFirstName: string = this.highlightMatch(user.firstName, this.searchTerm);
        const highlightedLastName: string = this.highlightMatch(user.lastName || "", this.searchTerm);
        const highlightedEmail: string = this.highlightMatch(user.emailAddress, this.searchTerm);
        const highlightedId: string = this.highlightMatch(user.id.toString(), this.searchTerm);

        // Create the table row with highlighted text
        return `
            <tr>
                <td>${highlightedId}</td>
                <td>${highlightedFirstName} ${highlightedLastName}</td>
                <td>${highlightedEmail}</td>
                <td>${this.formatDate(user.dateOfBirth)}</td>
                <td>
                    ${user.isVerified
                        ? "<i class=\"bi bi-check-square-fill green\"></i>"
                        : "<i class=\"bi bi-x-lg red\"></i>"}
                </td>
                <td>
                    ${user.isAdmin
                        ? "<i class=\"bi bi-check-square-fill green\"></i>"
                        : "<i class=\"bi bi-x-lg red\"></i>"}
                </td>
                <td>
                    <div class="btn-group" role="group">
                        <button type="button" class="btn btn-primary" title="Edit User">
                            <i class="bi bi-pencil-square"></i>
                        </button>
                        <button type="button" class="btn btn-danger" title="Delete User">
                            <i class="bi bi-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>`;
    }

    private formatDate(isoString: string | null): string {
        if (!isoString) {
            return "N/A"; // Return a default value if dateOfBirth is null
        }
        const date: Date = new Date(isoString);
        date.setDate(date.getDate() + 1);
        const day: string = String(date.getUTCDate()).padStart(2, "0");
        const month: string = String(date.getUTCMonth() + 1).padStart(2, "0"); // Months are 0-indexed
        const year: number = date.getUTCFullYear();

        return `${day}/${month}/${year}`;
    }

    /**
     * Highlights the search term in the given text.
     * @param text The text to search within.
     * @param searchTerm The term to highlight.
     * @returns The text with highlighted matches wrapped in <mark> tags.
     */
    private highlightMatch(text: string, searchTerm: string): string {
        if (!searchTerm || searchTerm === "") {
            return text;
        }

        // Create a regular expression with case-insensitive flag
        const regex: RegExp = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
        return text.replace(regex, "<mark>$1</mark>");
    }
}

window.customElements.define("admin-user-overview", AdminUserOverviewComponent);
